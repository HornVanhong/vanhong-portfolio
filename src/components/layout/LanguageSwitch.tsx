import Link from "next/link";
import { cn, localePath } from "@/lib/utils";
import { LOCALES, type Locale } from "@/types";

export const languageLabels: Record<Locale, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  km: { short: "KH", name: "ភាសាខ្មែរ" },
  ko: { short: "KR", name: "한국어" },
};

/** Same page in another language, keeping the current section in view. */
export const languageHref = (l: Locale, path: string, section: string | null) =>
  localePath(l, path) + (section && section !== "home" ? `#${section}` : "");

interface Props {
  lang: Locale;
  path: string;
  label: string;
  /** Section to keep in view after switching. */
  section: string | null;
}

export function LanguageSwitch({ lang, path, label, section }: Props) {
  return (
    <nav aria-label={label} className="flex overflow-hidden rounded-lg border border-neon/50 font-mono text-xs">
      {LOCALES.map((l) => (
        // Client-side navigation: no page reload. <HtmlLang> updates <html lang>.
        <Link
          key={l}
          href={languageHref(l, path, section)}
          scroll={!!section && section !== "home"}
          lang={l}
          hrefLang={l}
          data-sound-click="glitch"
          aria-label={`${languageLabels[l].short} – ${languageLabels[l].name}`}
          aria-current={l === lang ? "true" : undefined}
          className={cn("grid h-10 min-w-9 sm:min-w-10 place-items-center", l === lang ? "bg-neon/15 text-neon" : "text-dim hover:text-ink")}
        >
          {languageLabels[l].short}
        </Link>
      ))}
    </nav>
  );
}
