export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

import en from "../../messages/en.json";
import fr from "../../messages/fr.json";

const dict = { en, fr } as const;

export function getDict(locale: Locale) {
  return dict[locale];
}
