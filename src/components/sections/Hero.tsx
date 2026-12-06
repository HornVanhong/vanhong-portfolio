import { Mail, Mouse, SquareTerminal } from "lucide-react";
import type { CSSProperties } from "react";
import { BootScreen } from "@/components/ui/BootScreen";
import { CvPreview } from "@/components/ui/CvPreview";
import { HackingSession } from "@/components/ui/HackingSession";
import { MatrixToggle } from "@/components/ui/MatrixToggle";
import { Portrait } from "@/components/ui/Portrait";
import { ProfileOrbit } from "@/components/ui/ProfileOrbit";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Terminal } from "@/components/ui/Terminal";
import { EnterWorldButton } from "@/components/world/WorldLauncher";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { certificates } from "@/data/certificates";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types";


const WHOAMI = "whoami";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  const [first = "", ...restName] = profile.displayName[lang].toUpperCase().split(" ");
  const [hello = "", ...restHello] = t.hello.split(" ");
  const navLabel = (id: string) => navigation.find((n) => n.id === id)?.label[lang] ?? id;
  // Live counts from the site's own data, each linking to its section.
  const stats = [
    { id: "projects", value: projects.length },
    { id: "skills", value: skillCategories.reduce((n, c) => n + c.skills.length, 0) },
    { id: "certificates", value: certificates.length },
    { id: "experience", value: experience.length },
  ].map((x) => ({ ...x, label: navLabel(x.id) }));

  return (
    <section id="home" aria-labelledby="hero-title">
      <BootScreen />
      <div className="frame overflow-hidden">
        <div aria-hidden className="crt" />

        <div className="relative mx-auto flex min-h-[calc(100svh-1.5rem)] max-w-[112rem] flex-col px-5 pb-1 pt-20 md:px-9">
          <div className="grid flex-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_26rem] xl:grid-cols-[minmax(0,1fr)_31rem] 2xl:grid-cols-[minmax(0,1fr)_36rem] lg:items-center">
            <div className="boot min-w-0 lg:max-w-[46rem] lg:pt-3">
              <div className="font-mono text-sm leading-relaxed md:text-base">
                <p className="text-green">root@vanhong:~$ <span className="typing text-ink" style={{ "--chars": `${WHOAMI.length}ch`, "--steps": WHOAMI.length } as CSSProperties}>{WHOAMI}</span></p>
                <p className="text-neon">{profile.displayName[lang]} <span aria-hidden className="cursor" /></p>
              </div>
              <h1 id="hero-title" className="mt-4">
                <span className="block text-2xl font-semibold md:text-3xl"><span className="text-neon">{hello}</span> {restHello.join(" ")}</span>
                <span className="mt-1 block text-[clamp(2.65rem,5.7vw,6.4rem)] font-bold leading-none md:whitespace-nowrap">
                  <span data-sound="glitch" className="glitch glitch-loop inline-block text-white [text-shadow:0_0_22px_rgba(255,255,255,.35)]" data-text={first}>{first}</span>{" "}
                  <span className="hero-name">{restName.join(" ")}</span>
                </span>
              </h1>
              <p className="mt-2 flex flex-wrap gap-x-4 font-display text-lg font-medium md:text-xl 2xl:text-2xl">
                <span>{t.role1}</span><span aria-hidden className="hidden text-green sm:inline">|</span><span className="text-neon">{t.role2}</span>
              </p>
              <p className="mt-4 font-display text-lg font-semibold text-neon [text-shadow:0_0_16px_rgba(0,255,136,.35)] md:text-xl 2xl:text-2xl">{t.headline}</p>
              <p className="mt-4 max-w-[38rem] font-mono text-[0.9375rem] leading-relaxed text-ink lg:max-w-[27rem] xl:max-w-[31rem] 2xl:max-w-[36rem]">{t.description}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <EnterWorldButton lang={lang} className="btn-primary col-span-2" />
                <a href="#projects" data-sound-click="confirm" className="btn btn-neon col-span-2"><SquareTerminal size={18} aria-hidden /> {t.work}</a>
                <CvPreview common={dict.common} className="btn-neon" iconSize={18} />
                <a href="#contact" className="btn btn-neon"><Mail size={18} aria-hidden /> {t.contact}</a>
              </div>
              <div className="mt-5 flex gap-3"><SocialLinks dict={dict} compact /></div>
            </div>
            <div className="boot boot-side order-first mx-auto w-full max-w-[19rem] sm:max-w-[26rem] lg:order-none lg:max-w-none"><ProfileOrbit variant="orbit3d" alt={t.portraitAlt} label={dict.projects.stack} status={profile.openToOpportunities ? dict.common.available : undefined} /></div>
          </div>

          <div className="boot boot-late relative mt-4">
            <HackingSession t={t} stats={stats} />
          </div>

          <div className="flex items-center justify-center">
            <a href="#identity" className="inline-flex min-h-11 items-center gap-2 px-2 font-mono text-xs uppercase text-neon hover:text-ink"><Mouse size={18} className="nudge" aria-hidden /> {t.scroll}</a>
            <MatrixToggle on={t.matrixOn} off={t.matrixOff} />
          </div>
        </div>
      </div>

      <div id="identity" className="frame">
        <div className="wrap grid gap-6 py-10 md:grid-cols-[17rem_1fr] md:py-14">
          <Portrait dict={dict} className="aspect-square max-md:hidden md:aspect-auto md:min-h-72" />
          <div className="min-w-0">
            <Terminal
              lang={lang}
              t={dict.terminal}
              identity={profile.terminal}
              skills={skillCategories.map((c) => `${c.title[lang]}: ${c.skills.join(", ")}`)}
              projects={projects.map(({ slug, title }) => ({ slug, title }))}
              sections={navigation.map((n) => n.id)}
              cv={profile.cv}
            />
            {profile.openToOpportunities && (
              <p className="mt-4 flex items-center gap-2 font-mono text-sm text-dim"><span aria-hidden className="size-2 bg-neon" /> {dict.common.available}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
