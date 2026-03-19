import en from "@/data/translations/en.json";
import te from "@/data/translations/te.json";
import { Language } from "./i18n";

export const getTranslations = (lang: Language) => {
  return lang === "te" ? te : en;
};
