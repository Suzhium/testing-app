import MiniSearch, { type Query, type SearchOptions, type SearchResult } from "minisearch";

import type { IMessage } from "@/models";

export type ChatSearchResult = SearchResult & IMessage;

class ChatSearch {
  private instance: MiniSearch<IMessage>;
  constructor() {
    this.instance = new MiniSearch<IMessage>({
      fields: ["text"],
      storeFields: ["id", "text", "username", "timestamp", "userId", "roomId", "type"],
      searchOptions: {
        boost: { text: 2 },
        fuzzy: 0.1,
      },
    });
  }

  add(message: IMessage) {
    // Add message to search index. Try-catching to prevent breaking the loop
    // if there's an error in adding the message to the search index. The most
    // common error is when the message is already indexed. If it happens, we
    // just ignore it.
    try {
      this.instance.add(message);
    } catch {
      // do nothing
    }
  }

  clear() {
    this.instance.removeAll();
  }

  search(query: Query, searchOptions?: SearchOptions): ChatSearchResult[] {
    return this.instance.search(query, searchOptions) as ChatSearchResult[];
  }
}

export const chatSearch = new ChatSearch();
