"use client";
import { Check, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CvPreview } from "@/components/ui/CvPreview";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import type { Dictionary } from "@/i18n";
import { cn, pad, sectionHref } from "@/lib/utils";
import { LOCALES, type Locale } from "@/types";
import { languageHref, languageLabels } from "./LanguageSwitch";

interface Props {
  lang: Locale;
  path: string;
  active: string;
  common: Dictionary["common"];
  t: Dictionary["nav"];
}

/**
 * A native modal dialog: focus trapping, Escape and inert background come from the browser.
 * Clicking the backdrop closes it. The slide-in/out animation lives in globals.css (.drawer).
 */
export function MobileMenu({ lang, path, active, common, t }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => {
    // Unlock scrolling before the browser follows an anchor or the route changes.
    document.documentElement.style.overflow = "";
    ref.current?.close();
  };

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Leave no open drawer behind when the desktop navigation takes over.
  useEffect(() => {
    const media = matchMedia("(min-width: 80rem)");
    const onChange = () => media.matches && ref.current?.close();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const section = path === "" ? active : null;

  return (
    <>
      <button
        type="button"
        aria-label={t.open}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
        className="grid size-10 shrink-0 place-items-center rounded-md border border-neon/60 text-neon transition-colors hover:bg-neon/10 xl:hidden"
      >
        <Menu size={19} aria-hidden />
      </button>
      <dialog
        ref={ref}
        aria-label={t.menu}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="drawer m-0 ml-auto h-dvh max-h-none w-[min(22rem,88vw)] max-w-none border-l border-neon/40 bg-bg text-ink shadow-[-12px_0_40px_rgba(0,255,136,.12)] backdrop:bg-black/70"
      >
        <div className="flex min-h-full flex-col p-5">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <span className="font-display font-bold text-neon [text-shadow:0_0_12px_rgba(0,255,136,.45)]">{profile.brand}</span>
            <button
              type="button"
              aria-label={t.close}
              onClick={close}
              className="grid size-10 place-items-center rounded-md border border-line text-dim transition-colors hover:border-neon/60 hover:text-neon"
            >
              <X size={19} aria-hidden />
            </button>
          </div>

          <nav aria-label={t.primary} className="mt-5">
            <p aria-hidden className="mb-2 font-mono text-xs uppercase tracking-widest text-dim">{"// "}{t.menu}</p>
            <ul className="grid gap-1">
              {navigation.map((item, i) => {
                const current = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={sectionHref(lang, item.id)}
                      onClick={close}
                      data-sound="nav"
                      aria-current={current ? "true" : undefined}
                      className={cn(
                        "flex min-h-12 items-center gap-3 rounded-md border px-3 font-display text-base transition-colors",
                        current
                          ? "border-neon/70 bg-neon/10 text-neon shadow-[0_0_16px_rgba(0,255,136,.18)]"
                          : "border-transparent text-ink hover:border-line hover:text-neon",
                      )}
                    >
                      <span aria-hidden className={cn("font-mono text-xs", current ? "text-neon" : "text-dim")}>{pad(i + 1)}</span>
                      {item.label[lang]}
                      {current && <span aria-hidden className="ml-auto size-1.5 rounded-full bg-neon shadow-[0_0_8px_#00ff88]" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <nav aria-label={common.language} className="mt-6">
            <p aria-hidden className="mb-2 font-mono text-xs uppercase tracking-widest text-dim">{"// "}{common.language}</p>
            <ul className="grid gap-1">
              {LOCALES.map((l) => {
                const current = l === lang;
                return (
                  <li key={l}>
                    {/* Same client-side switch as the desktop LanguageSwitch. */}
                    <Link
                      href={languageHref(l, path, section)}
                      scroll={!!section && section !== "home"}
                      onClick={close}
                      lang={l}
                      hrefLang={l}
                      data-sound-click="glitch"
                      aria-current={current ? "true" : undefined}
                      className={cn(
                        "flex min-h-12 items-center gap-3 rounded-md border px-3 transition-colors",
                        current
                          ? "border-neon/70 bg-neon/10 text-neon shadow-[0_0_16px_rgba(0,255,136,.18)]"
                          : "border-line text-ink hover:border-neon/50 hover:text-neon",
                      )}
                    >
                      <span className={cn("w-7 font-mono text-xs", current ? "text-neon" : "text-dim")}>{languageLabels[l].short}</span>
                      <span className="font-display">{languageLabels[l].name}</span>
                      {current && <Check size={16} aria-hidden className="ml-auto" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto grid gap-4 pt-6">
            {profile.openToOpportunities && (
              <p className="flex items-center gap-2 text-sm text-dim"><span aria-hidden className="size-2 bg-neon" /> {common.available}</p>
            )}
            <CvPreview common={common} className="btn-primary" />
          </div>
        </div>
      </dialog>
    </>
  );
}
