import type { Language } from "./types";

const money = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", minimumFractionDigits: 0 });
const day = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", timeZone: "UTC" });

export const formatMoney = (amount: number) => money.format(amount);
export const formatDay = (iso: string) => day.format(new Date(iso));

export const speaks: Record<Language, string> = {
  de: "mówi po niemiecku",
  en: "mówi po angielsku",
  es: "mówi po hiszpańsku",
  fr: "mówi po francusku",
};
