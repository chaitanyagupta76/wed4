export type Language = "en" | "te";

export function getLang(searchParams: any): Language {
  return searchParams?.lang === "te" ? "te" : "en";
}
