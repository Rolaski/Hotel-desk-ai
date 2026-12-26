import { conversations, rooms } from "./demo-data";
import type { HotelClient } from "./hotel-client";

/** Stands in for network and model time, so loading states behave as they will with the real API. */
const LATENCY = { rooms: 450, check: 500, reply: 900, guest: 1100 };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const demoClient: HotelClient = {
  async getRooms() {
    await wait(LATENCY.rooms);
    return rooms;
  },

  async *send(_room, requestId) {
    for (const [index, step] of (conversations[requestId] ?? []).entries()) {
      if (step.type === "checking") await wait(LATENCY.check);
      else if (step.type === "message" && step.message.from === "assistant") await wait(LATENCY.reply);
      else if (step.type === "message" && index > 0) await wait(LATENCY.guest);
      yield step;
    }
  },
};
