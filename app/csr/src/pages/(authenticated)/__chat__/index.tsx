import { env } from "@env";
import type { Message as AblyMessage } from "ably";
import { AblyProvider, useChannel } from "ably/react";
import { useAtom } from "jotai";
import moment from "moment";
import type React from "react";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { v7 as uuid } from "uuid";

import { type IChatAtom, type IPresence, type IRoom, type ITokenAtom, chatAtom, userAtom } from "@/atoms";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import { decryptAESGCM, encodedToBase64 } from "@/lib/crypto";
import { getStorage } from "@/lib/jotai";
import type { IChatPostRoomResponse, IMessage } from "@/models";
import { ablyClient } from "@/providers/ably-provider";
import { type ChatSearchResult, chatSearch } from "@/providers/chat-search-provider";
import {
  useChatGetPresenceQuery,
  useChatGetReadReceiptQuery,
  useChatGetRoomsQuery,
  useChatPostRoomMutation,
  useChatPutReadReceiptMutation,
} from "@/query";
import { useChatGetMessageQuery } from "@/query/chat/get-message";

import { EncryptedChannel } from "./components/encrypted-channel";
import type { GroupedMessages, WrappedComponentProps } from "./interface";

const ContentDesktop = lazy(() => import("./content-desktop"));
const ContentMobile = lazy(() => import("./content-mobile"));

const DEFAULT_PAGE_SIZE = 50;

const WrappedComponent: React.FC<WrappedComponentProps> = (props) => {
  const { breakpoint, chat, user, setChat } = props;

  // State
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [hasMoreMessages, setHasMoreMessages] = useState<boolean>(false);
  const [messageCurrentPage, setMessageCurrentPage] = useState<number>(1);
  const messagesRefMap = useRef<Record<string, HTMLDivElement>>({});
  const [currentPage] = useState<number>(1);
  const [messageInput, setMessageInput] = useState<string>("");
  const [channelName, setChannelName] = useState<string>(chat.currentRoom?.roomName ?? ""); // Add a channelName state to trigger reinitialization
  const [searchMode, setSearchMode] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [searchResult, setSearchResult] = useState<ChatSearchResult[]>([]);

  // Query
  const chatGetMessageQuery = useChatGetMessageQuery();

  // Hooks
  const messageCallback = (message: AblyMessage) => {
    setMessages((prev) => [...prev, message.data]);

    if (!chat.lastMessageId || message.data.id > chat.lastMessageId) {
      setChat({ ...chat, lastMessageId: message.data.id });
    }

    chatSearch.add(message.data);
  };
  const { channel } = useChannel(channelName, messageCallback);

  // Functions
  const getGroupedMessages = (messages: IMessage[]) => {
    return messages.reduce((acc, message) => {
      // Get date part only by resetting time to 00:00:00
      const messageDate = new Date(message.timestamp);
      const dateString = `${messageDate.getFullYear()}-${messageDate.getMonth() + 1}-${messageDate.getDate()}`;

      const existingGroup = acc.find((group) => group.date === dateString);

      if (existingGroup) {
        // If the group already exists, push the message to the existing date group
        existingGroup.messages.push(message);
      } else {
        // If the group doesn't exist, create a new date group

        let formattedDate: string;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        const dateMoment = moment(messageDate);
        const todayMoment = moment().startOf("day");

        // Format date to "Today", "Yesterday", or "MMM DD, YYYY"
        if (dateMoment.isSame(todayMoment, "day")) {
          formattedDate = "Today";
        } else if (dateMoment.isSame(todayMoment.clone().subtract(1, "days"), "day")) {
          formattedDate = "Yesterday";
        } else {
          formattedDate = dateMoment.format("MMM DD, YYYY");
        }

        acc.push({
          index: acc.length,
          label: formattedDate,
          date: dateString,
          messages: [message],
        });
      }
      return acc;
    }, [] as GroupedMessages[]);
  };

  const handleSendMessage = async (text: string) => {
    // Prevent sending empty message
    if (!text.trim()) return;

    const message: IMessage = {
      userId: user.id,
      roomId: chat.currentRoomId || "",
      id: uuid(),
      text,
      username: `${user.firstName} ${user.lastName}`.trim(),
      timestamp: new Date().toISOString(),
      type: "text",
    };

    chatSearch.add(message);

    try {
      await channel.publish("message", message);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  const handleLoadMoreMessages = async () => {
    if (!chat.currentRoomId || !chat.currentRoom?.roomKey) return;

    // Calculate next page to fetch
    const nextPage = messageCurrentPage + 1;

    try {
      // Get messages from the server with pagination
      const res = await chatGetMessageQuery.mutateAsync({
        roomId: chat.currentRoomId,
        params: { limit: DEFAULT_PAGE_SIZE, page: nextPage, sort_by: "desc", order_by: "id" },
      });

      // Check if we received any messages
      if (!res.data || res.data.length === 0) {
        setHasMoreMessages(false);
        return;
      }

      const olderMessages: IMessage[] = [];
      for (const message of res.data) {
        try {
          // Decrypt message using room key
          const decryptedMessage = await decryptAESGCM(message.value, encodedToBase64(chat.currentRoom.roomKey));

          const decryptedMsg: IMessage = {
            userId: message.sender_id,
            roomId: message.room_id,
            id: message.id,
            text: decryptedMessage,
            username: message.sender_details.name,
            timestamp: new Date(message.sent_at).toISOString(),
            type: message.type,
          };

          olderMessages.push(decryptedMsg);

          // Add to search index
          chatSearch.add(decryptedMsg);
        } catch (err) {
          console.error("Error decrypting message", err);
        }
      }

      // Sort messages by timestamp ascending before appending
      olderMessages.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

      // Prepend older messages to current messages state
      setMessages((prevMessages) => [...olderMessages, ...prevMessages]);

      // Update pagination state
      setMessageCurrentPage(nextPage);
      setHasMoreMessages(res.metadata.total_page > nextPage);
    } catch (error) {
      console.error("Error loading more messages:", error);
      toast.error("Failed to load more messages");
    }
  };

  const fetchMessages = async (params?: { ascending: boolean; appendMessage: boolean; page: number; limit: number }) => {
    const { ascending = false, appendMessage = false, page = currentPage, limit = DEFAULT_PAGE_SIZE } = params || {};

    try {
      // Get messages from the server
      const res = await chatGetMessageQuery.mutateAsync({
        roomId: chat.currentRoomId || "",
        params: { limit, page, sort_by: ascending ? "asc" : "desc", order_by: "id" },
      });

      const messages: IMessage[] = [];
      let lastMessageId = "";
      for (const message of res.data) {
        try {
          // Decrypt message using room key
          const decryptedMessage = await decryptAESGCM(message.value, encodedToBase64(chat.currentRoom?.roomKey ?? ""));

          messages.push({
            userId: message.sender_id,
            roomId: message.room_id,
            id: message.id,
            text: decryptedMessage,
            username: message.sender_details.name,
            timestamp: new Date(message.sent_at).toISOString(),
            type: message.type,
          });

          // Update last message id
          if (message.id > lastMessageId) lastMessageId = message.id;
        } catch (err) {
          console.error("Error decrypting message", err);
        }
      }

      // Sort message ascendingly
      messages.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

      setHasMoreMessages(res.metadata.total_page > res.metadata.page);

      // Consolidate messages
      if (appendMessage) {
        setMessages((prev) => [...prev, ...messages]);
      } else {
        setMessages(messages);
      }

      // Update last message id
      setChat({ ...chat, lastMessageId });
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const indexMessages = async () => {
    let page = 1;

    while (true) {
      const res = await chatGetMessageQuery.mutateAsync({
        roomId: chat.currentRoomId || "",
        params: { limit: DEFAULT_PAGE_SIZE, page, sort_by: "desc", order_by: "id" },
      });

      for (const m of res.data || []) {
        try {
          // Decrypt message using room key
          const decryptedMessage = await decryptAESGCM(m.value, encodedToBase64(chat.currentRoom?.roomKey ?? ""));

          const message = {
            userId: m.sender_id,
            roomId: m.room_id,
            id: m.id,
            text: decryptedMessage,
            username: m.sender_details.name,
            timestamp: new Date(m.sent_at).toISOString(),
            type: m.type,
          };

          chatSearch.add(message);
        } catch (err) {
          console.error("Error decrypting message", err);
        }
      }

      if ((res.data || []).length === 0) break;

      page++;
    }
  };

  const handleSearch = (searchTerm: string) => {
    setSearchTerm(searchTerm);

    if (!searchTerm) {
      setSearchResult([]);
      return;
    }

    const result = chatSearch.search(searchTerm);
    setSearchResult(result as ChatSearchResult[]);
  };

  const scrollToMessage = (messageId: string) => {
    const messageElement = messagesRefMap.current[messageId];

    if (messageElement) {
      messageElement.scrollIntoView({ behavior: "smooth" });
      // Optionally highlight the message temporarily
      messageElement.classList.add("highlighted-message");
      setTimeout(() => {
        messageElement.classList.remove("highlighted-message");
      }, 2000);
    }
  };

  const handleAddMessageRef = (messageId: string, ref: HTMLDivElement) => {
    // Store the reference in the ref map without causing a rerender
    messagesRefMap.current[messageId] = ref;
  };

  // Effects
  // This useEffect will run when the channel changes due to channelName changes
  useEffect(() => {
    if (channel) {
      fetchMessages();
      indexMessages();
    }
  }, [channel, channelName]);

  // Additional effect to update channelName when currentRoom changes from outside this component
  useEffect(() => {
    if (chat.currentRoom?.roomName && chat.currentRoom.roomName !== channelName) {
      setChannelName(chat.currentRoom.roomName);
    }
  }, [chat.currentRoom]);

  return (
    <>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <ContentDesktop
            chat={chat}
            handleSendMessage={handleSendMessage}
            groupedMessages={getGroupedMessages(messages)}
            user={user}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
            searchMode={searchMode}
            setSearchMode={setSearchMode}
            searchTerm={searchTerm}
            handleSearch={handleSearch}
            searchResult={searchResult}
            scrollToMessage={scrollToMessage}
            handleAddMessageRef={handleAddMessageRef}
            hasMoreMessages={hasMoreMessages}
            handleLoadMoreMessages={handleLoadMoreMessages}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <ContentMobile
            chat={chat}
            handleSendMessage={handleSendMessage}
            groupedMessages={getGroupedMessages(messages)}
            user={user}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
            searchMode={searchMode}
            setSearchMode={setSearchMode}
            searchTerm={searchTerm}
            handleSearch={handleSearch}
            searchResult={searchResult}
            scrollToMessage={scrollToMessage}
            handleAddMessageRef={handleAddMessageRef}
            hasMoreMessages={hasMoreMessages}
            handleLoadMoreMessages={handleLoadMoreMessages}
          />
        </Suspense>
      </ShowIf>
    </>
  );
};

export const Component = () => {
  // States
  const intervalRef = useRef<NodeJS.Timeout>();
  const [chat, setChat] = useAtom(chatAtom);
  const [user] = useAtom(userAtom);

  // Queries
  const chatPostRoomMutation = useChatPostRoomMutation();
  const chatGetPresenceQuery = useChatGetPresenceQuery();
  const chatGetReadReceiptQuery = useChatGetReadReceiptQuery();
  const chatPutReadReceiptMutation = useChatPutReadReceiptMutation();
  const chatGetRoomsQuery = useChatGetRoomsQuery();

  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // Functions
  const pollingFunction = async () => {
    // Rather than using atom, it uses getStorage to get the chat atom from the cookie.
    // The reason is polling function will use initial chat atom state. It can cause
    // the polling function to use the old chat atom state. It can be solved by using
    // storage since it will always get the latest state from actual storage.

    const chat = getStorage<IChatAtom>("chat", {}, "cookie");

    let rooms = [...(chat.rooms || [])];
    const [presence, readReceipts] = await Promise.all([
      chatGetPresenceQuery.mutateAsync(chat.currentRoomId || ""),
      chatPutReadReceiptMutation.mutateAsync({
        roomId: chat.currentRoomId || "",
        data: { last_message_id: chat.lastMessageId ?? "" },
      }),
    ]);

    if (!presence.data || !readReceipts.read_receipts) return;

    const presences: IPresence[] = [];
    for (const p of presence.data.presences || []) {
      presences.push({
        userId: p.user_id,
        state: p.state,
        lastSeenAt: p.last_seen_at,
      });
    }

    const roomIndex = rooms.findIndex((room) => room.roomId === readReceipts.room_id);

    if (roomIndex >= 0 && !!rooms[roomIndex]) {
      const room: IRoom = {
        ...rooms[roomIndex],
        readReceipts: (readReceipts.read_receipts || []).map((r) => ({
          userId: r.user_id,
          lastMessageId: r.last_message_id,
          updatedAt: r.updated_at,
        })),
      };

      rooms = rooms.filter((r) => r.roomId !== room.roomId);
      rooms.push(room);
    }

    setChat((prev) => ({ ...prev, presences, rooms }));
  };

  const init = async () => {
    // Atom for access token can't wait until the whole atom is loaded. Thus
    // we need to use getStorage to get the value of the atom directly from the
    // local storage.
    const token = getStorage<ITokenAtom>("token", {}, "cookie");

    if (token.role !== "user") navigate("/");

    let room: IChatPostRoomResponse | null = null;
    try {
      room = await chatPostRoomMutation.mutateAsync();
    } catch {
      const res = await chatGetRoomsQuery.mutateAsync({ page: 1, limit: DEFAULT_PAGE_SIZE });

      if (res.data.length > 0 && res.data[0]) {
        room = {
          data: {
            room_id: res.data[0].room_id,
            room_key: res.data[0].room_key,
            room_name: res.data[0].room_name,
          },
        };
      }
    }
    const roomList = await chatGetRoomsQuery.mutateAsync({ page: 1, limit: DEFAULT_PAGE_SIZE });

    if (!room?.data) {
      return toast.error("Failed to initialize chat");
    }

    let rooms: IRoom[] = [];

    const members = (roomList.data || []).find((r) => r.room_id === room.data.room_id)?.members || [];

    const decryptedRoomName = await decryptAESGCM(room.data.room_name, encodedToBase64(room.data.room_key));

    rooms = [
      {
        roomId: room.data.room_id,
        roomKey: room.data.room_key,
        roomName: decryptedRoomName,
        readReceipts: [],
        members,
      },
    ];

    const currentRoomId = rooms[0]?.roomId || "";
    const currentRoom = rooms.length > 0 ? rooms[0] : null;

    const [presence, readReceipt] = await Promise.all([
      chatGetPresenceQuery.mutateAsync(currentRoomId),
      chatGetReadReceiptQuery.mutateAsync(currentRoomId),
    ]);

    const presences: IPresence[] = [];
    for (const p of presence.data.presences || []) {
      presences.push({
        userId: p.user_id,
        state: p.state,
        lastSeenAt: p.last_seen_at,
      });
    }

    const roomIndex = rooms.findIndex((room) => room.roomId === readReceipt.data.room_id);
    if (roomIndex >= 0 && !!rooms[roomIndex]) {
      const room: IRoom = {
        ...rooms[roomIndex],
        readReceipts: (readReceipt.data.read_receipts || []).map((r) => ({
          userId: r.user_id,
          lastMessageId: r.last_message_id,
          updatedAt: r.updated_at,
        })),
      };

      rooms = rooms.filter((r) => r.roomId !== room.roomId);
      rooms.push(room);
    }

    setChat((prev) => ({
      ...prev,
      rooms,
      currentRoomId,
      presences,
      currentRoom: currentRoom || null,
      isInitialized: true,
    }));

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(pollingFunction, env.VITE_POLLING_INTERVAL ?? 10000);
  };

  const cleanup = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  return (
    <Async request={init} cleanup={cleanup} skeleton={<Spin />}>
      <AblyProvider client={ablyClient}>
        <EncryptedChannel channelName={chat.currentRoom?.roomName ?? ""} encryptionKey={chat.currentRoom?.roomKey ?? ""}>
          <WrappedComponent breakpoint={breakpoint} chat={chat} user={user} setChat={setChat} />
        </EncryptedChannel>
      </AblyProvider>
    </Async>
  );
};
