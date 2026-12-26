export type Language = "de" | "en" | "es" | "fr";
export type PackageName = "Standard" | "Comfort" | "Premium";

export interface Message {
  from: "guest" | "assistant";
  original: string;
  polish: string;
}

/** One line in the guest's record. `amount` is set only when the bill changes. */
export interface HotelEvent {
  text: string;
  amount?: number;
}

/** Something the guest asks for. The demo offers these instead of a microphone. */
export interface GuestRequest {
  id: string;
  polish: string;
}

export interface Room {
  number: string;
  guest: string;
  language: Language;
  package: PackageName;
  checkIn: string;
  checkOut: string;
  requests: GuestRequest[];
}

export type ConversationUpdate =
  | { type: "checking"; text: string }
  | { type: "message"; message: Message }
  | { type: "event"; event: HotelEvent };
