import type { ConversationUpdate, Room } from "./types";

/**
 * The only way components reach hotel data.
 * Replace `demoClient` with an API-backed client once the backend exists.
 */
export interface HotelClient {
  getRooms(): Promise<Room[]>;
  send(room: string, requestId: string): AsyncIterable<ConversationUpdate>;
}
