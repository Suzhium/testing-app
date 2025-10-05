import { z } from "zod";

import { MetadataPagination } from "./common";

export const MessageSchema = z.object({
  id: z.string(),
  text: z.string(),
  username: z.string(),
  timestamp: z.string(),
  userId: z.string(),
  roomId: z.string(),
  type: z.string(),
});

export type IMessage = z.infer<typeof MessageSchema>;

export const RoomMemberSchema = z.object({
  user_id: z.string(),
  name: z.string(),
  role: z.string(),
});

export type IRoomMember = z.infer<typeof RoomMemberSchema>;

export const ChatGetRoomResponseSchema = z.object({
  data: z.array(
    z.object({
      room_id: z.string(),
      room_name: z.string(),
      room_key: z.string(),
      members: z.array(RoomMemberSchema),
    }),
  ),
  metadata: MetadataPagination,
});

export type IChatGetRoomsResponse = z.infer<typeof ChatGetRoomResponseSchema>;

export const ChatPostRoomResponseSchema = z.object({
  data: z.object({
    room_id: z.string(),
    room_name: z.string(),
    room_key: z.string(),
  }),
});

export type IChatPostRoomResponse = z.infer<typeof ChatPostRoomResponseSchema>;

export const ChatPostRequestTokenResponseSchema = z.object({
  data: z.object({
    token: z.string(),
    keyName: z.string(),
    expires: z.number(),
    clientId: z.string(),
    issued: z.number(),
    capability: z.string(),
  }),
});

export type IChatPostRequestTokenResponse = z.infer<typeof ChatPostRequestTokenResponseSchema>;

export const ChatGetPresenceResponseSchema = z.object({
  data: z.object({
    room_id: z.string(),
    presences: z.array(
      z.object({
        user_id: z.string(),
        state: z.string(),
        last_seen_at: z.date(),
      }),
    ),
  }),
});

export type IChatGetPresenceResponse = z.infer<typeof ChatGetPresenceResponseSchema>;

export const ChatPutPresenceResponseSchema = z.object({
  data: z.object({
    user_id: z.string(),
    state: z.string(),
    last_seen_at: z.date(),
  }),
});

export type IChatPutPresenceResponse = z.infer<typeof ChatPutPresenceResponseSchema>;

export const ChatGetReadReceiptResponseSchema = z.object({
  data: z.object({
    room_id: z.string(),
    read_receipts: z.array(
      z.object({
        user_id: z.string(),
        room_id: z.string(),
        last_message_id: z.string(),
        updated_at: z.date(),
      }),
    ),
  }),
});

export type IChatGetReadReceiptResponse = z.infer<typeof ChatGetReadReceiptResponseSchema>;

export const ChatPutReadReceiptRequestSchema = z.object({
  last_message_id: z.string(),
});

export type IChatPutReadReceiptRequest = z.infer<typeof ChatPutReadReceiptRequestSchema>;

export const ChatPutReadReceiptResponseSchema = z.object({
  room_id: z.string(),
  read_receipts: z.array(
    z.object({
      user_id: z.string(),
      room_id: z.string(),
      last_message_id: z.string(),
      updated_at: z.date(),
    }),
  ),
});

export type IChatPutReadReceiptResponse = z.infer<typeof ChatPutReadReceiptResponseSchema>;

export const ChatGetMessageParamSchema = z.object({
  limit: z.number().default(25),
  page: z.number().default(1),
  sort_by: z.string().default("desc"),
  order_by: z.string().default("id"),
});

export type IChatGetMessageParam = z.infer<typeof ChatGetMessageParamSchema>;

export const ChatGetMessageResponseSchema = z.object({
  data: z.array(
    z.object({
      id: z.string(),
      sender_id: z.string(),
      sender_details: z.object({
        id: z.string(),
        name: z.string(),
        role: z.string(),
      }),
      room_id: z.string(),
      type: z.string(),
      value: z.string(),
      reply_to: z.string(),
      forwarded_from: z.string(),
      is_encrypted: z.boolean(),
      sent_at: z.date(),
    }),
  ),
  metadata: MetadataPagination,
});

export type IChatGetMessageResponse = z.infer<typeof ChatGetMessageResponseSchema>;
