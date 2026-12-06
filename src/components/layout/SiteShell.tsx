import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { NeonCursor } from "@/components/ui/NeonCursor";
import { PointerGlow } from "@/components/ui/PointerGlow";
import { SoundEffects } from "@/components/ui/SoundEffects";
import { SiteBackground } from "@/components/world/SiteBackground";
import { WorldLauncher } from "@/components/world/WorldLauncher";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface Props {
  lang: Locale;
  dict: Dictionary;
  /** Path without the language prefix; "" for the home page. */
  path: string;
  children: ReactNode;
}

export function SiteShell({ lang, dict, path, children }: Props) {
  return (
    <>
      <SiteBackground lang={lang} />
      <Navbar lang={lang} path={path} common={dict.common} t={dict.nav} />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">{children}</main>
      <Footer lang={lang} dict={dict} />
      <ChatWidget lang={lang} t={dict.chat} />
      <PointerGlow />
      <NeonCursor />
      <SoundEffects />
      <WorldLauncher
        lang={lang}
        hero={{ hello: dict.hero.hello, role1: dict.hero.role1, role2: dict.hero.role2, headline: dict.hero.headline, description: dict.hero.description }}
        common={{ soundOn: dict.common.soundOn, soundOff: dict.common.soundOff, newTab: dict.common.newTab, pending: dict.common.pending }}
      />
    </>
  );
}
