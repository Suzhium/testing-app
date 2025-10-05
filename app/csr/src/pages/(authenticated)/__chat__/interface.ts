import type { IChatAtom, IUserAtom } from "@/atoms";
import type { Breakpoints } from "@/hooks/use-breakpoint";
import type { IMessage } from "@/models";
import type { ChatSearchResult } from "@/providers/chat-search-provider";

export interface PresenceMember {
  data: {
    username: string;
    status?: string;
    timestamp?: string;
  };
}

export interface GroupedMessages {
  index: number;
  label: string;
  date: string;
  messages: IMessage[];
}
export type ContentProps = {
  goBack?: () => void;
  chat: IChatAtom;
  handleSendMessage: (message: string) => Promise<void>;
  groupedMessages: GroupedMessages[];
  user: IUserAtom;
  messageInput: string;
  setMessageInput: (message: string) => void;
  searchMode: boolean;
  setSearchMode: (searchMode: boolean) => void;
  searchTerm: string;
  handleSearch: (searchTerm: string) => void;
  searchResult: ChatSearchResult[];
  scrollToMessage: (messageId: string) => void;
  handleAddMessageRef: (messageId: string, ref: HTMLDivElement) => void;
  hasMoreMessages: boolean;
  handleLoadMoreMessages: () => void;
};

export interface WrappedComponentProps {
  user: IUserAtom;
  breakpoint: Breakpoints;
  chat: IChatAtom;
  setChat: (chat: IChatAtom) => void;
}
