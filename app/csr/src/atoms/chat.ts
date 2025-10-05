import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";
import type { IRoomMember } from "@/models";

export interface IPresence {
  userId: string;
  state: string;
  lastSeenAt: Date;
}

export interface IReadReceipt {
  userId: string;
  lastMessageId: string;
  updatedAt: Date;
}

export interface IRoom {
  roomId: string;
  roomName: string;
  roomKey: string;
  readReceipts: IReadReceipt[];
  members: IRoomMember[];
}

export interface IChatAtom {
  token: {
    capability: string;
    clientId: string;
    expires: number;
    issued: number;
    keyName: string;
    token: string;
  } | null;
  rooms: IRoom[];
  currentRoom: IRoom | null;
  presences: IPresence[];
  currentRoomId: string;
  lastMessageId: string | null;
  isInitialized: boolean;
}

export const chatAtom = atomWithStorage<IChatAtom>(
  "chat",
  {
    token: null,
    rooms: [],
    currentRoom: null,
    currentRoomId: "",
    lastMessageId: null,
    presences: [],
    isInitialized: false,
  },
  atomStorage<IChatAtom>("cookie"),
);
