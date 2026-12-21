"use client";
import gsap from "gsap";
import { Download, ExternalLink as ExternalIcon, Lock, Mail, MapPin, MessageSquare, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects, projectTech } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { FacebookIcon, GithubIcon, LinkedinIcon, TelegramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { localePath } from "@/lib/utils";
import type { Locale, TimelineEntry } from "@/types";
import { interactableById, SKILL_NODES } from "../layout";
import { closePanel } from "../scene/Player";
import type { WorldStrings } from "../strings";

export interface PanelText {
  lang: Locale;
  t: WorldStrings;
  hero: { hello: string; role1: string; role2: string; headline: string; description: string };
  newTab: string;
  pending: string;
}

interface Props extends PanelText {
  id: string;
  /** Leaves the world and scrolls the portfolio to a section. */
  onSection: (section: string) => void;
}

const CERT_KEYWORDS: Record<string, RegExp> = {
  cybersecurity: /cyber|security/i,
  pentest: /penetration/i,
  networking: /network|ccna/i,
  python: /python/i,
  javascript: /javascript|web/i,
  ai: /\bai\b|llm/i,
  devops: /linux|docker/i,
  software: /coding|software|flutter/i,
};

const SOCIAL = [
  { key: "github", label: "GitHub", Icon: GithubIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
  { key: "telegram", label: "Telegram", Icon: TelegramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
] as const;

function Chips({ items, icons = false }: { items: string[]; icons?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s} className="inline-flex items-center gap-1.5 rounded border border-line bg-neon/5 px-2.5 py-1 font-mono text-xs text-ink">
          {icons && <ToolIcon name={s} className="size-4" />}
          {s}
        </li>
      ))}
    </ul>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 mt-6 font-mono text-xs uppercase tracking-[0.18em] text-neon">{children}</h3>;
}

function Actions({ children }: { children: ReactNode }) {
  return <div className="mt-7 flex flex-wrap gap-3">{children}</div>;
}

function SectionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} data-sound-click="confirm" className="btn btn-neon min-h-11">
      <ExternalIcon size={16} aria-hidden /> {label}
    </button>
  );
}

function Timeline({ entry, lang, t, onSection, section }: { entry: TimelineEntry; lang: Locale; t: WorldStrings; onSection: (s: string) => void; section: string }) {
  return (
    <>
      <div className="flex items-start gap-4">
        {entry.logo && (
          <span className="grid size-16 shrink-0 place-items-center rounded-lg bg-white/95 p-2">
            <Image src={entry.logo} alt="" width={64} height={64} unoptimized className="max-h-12 w-auto object-contain" />
          </span>
        )}
        <div className="min-w-0">
          {entry.period && <p className="font-mono text-xs text-neon">{entry.period[lang]}</p>}
          <h2 id="world-panel-title" className="mt-1 text-2xl font-bold text-ink md:text-3xl">{entry.title[lang]}</h2>
          <p className="mt-1 text-dim">{entry.org}</p>
        </div>
      </div>
      <ul className="mt-6 space-y-2">
        {entry.points.map((p) => (
          <li key={p.en} className="flex gap-3 text-ink"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-neon" />{p[lang]}</li>
        ))}
      </ul>
      {entry.skills.length > 0 && (
        <>
          <Heading>{t.related}</Heading>
          <Chips items={entry.skills} icons />
        </>
      )}
      <Actions><SectionButton label={t.viewInPortfolio} onClick={() => onSection(section)} /></Actions>
    </>
  );
}

function Content({ id, lang, t, hero, newTab, pending, onSection }: Props) {
  const item = interactableById(id);
  if (!item) return null;

  switch (item.kind) {
    case "about": {
      const counts = [
        [t.zones.projects, projects.length],
        [t.zones.skills, skillCategories.reduce((n, c) => n + c.skills.length, 0)],
        [t.zones.certificates, certificates.length],
        [t.zones.experience, experience.length],
      ] as const;
      return (
        <>
          <div className="flex items-center gap-5">
            <Image src="/images/profle/VH_Profile_cutout_full.webp" alt="" width={96} height={96} unoptimized className="size-24 shrink-0 rounded-full border border-neon/50 bg-neon/10 object-cover" />
            <div>
              <p className="font-mono text-xs text-neon">{hero.hello}</p>
              <h2 id="world-panel-title" className="text-3xl font-bold text-ink md:text-4xl">{profile.displayName[lang]}</h2>
              <p className="mt-1 font-display text-neon">{hero.role1} | {hero.role2}</p>
            </div>
          </div>
          <p className="mt-6 font-display text-lg font-semibold text-ink">{hero.headline}</p>
          <p className="mt-3 text-dim">{hero.description}</p>
          <p className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-ink"><MapPin size={16} className="text-neon" aria-hidden /> {profile.location[lang]}</p>
          <Heading>{t.identity}</Heading>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 font-mono text-sm">
            {profile.terminal.map((r) => (
              <div key={r.key} className="contents"><dt className="text-dim">{r.key}</dt><dd className="text-ink">{r.value}</dd></div>
            ))}
          </dl>
          <Heading>{t.stats}</Heading>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {counts.map(([label, n]) => (
              <div key={label} className="rounded border border-line bg-neon/5 p-3">
                <dd className="font-display text-3xl font-bold text-neon">{String(n).padStart(2, "0")}</dd>
                <dt className="font-mono text-xs uppercase text-dim">{label}</dt>
              </div>
            ))}
          </dl>
          <Actions>
            <SectionButton label={t.viewInPortfolio} onClick={() => onSection("about")} />
            <a href={profile.cv} download className="btn btn-neon min-h-11"><Download size={16} aria-hidden /> {t.downloadCv}</a>
          </Actions>
        </>
      );
    }

    case "skill": {
      const node = SKILL_NODES.find((n) => n.key === item.ref)!;
      const tags: readonly string[] = node.tags;
      const related = projects.filter((p) => projectTech(p).some((s) => tags.includes(s)));
      const certs = certificates.filter((c) => c.skills.some((s) => tags.includes(s)) || CERT_KEYWORDS[node.key]?.test(c.title));
      return (
        <>
          <p className="font-mono text-xs text-neon">{`${t.zones.skills.toUpperCase()} // ${String(SKILL_NODES.indexOf(node) + 1).padStart(2, "0")}`}</p>
          <h2 id="world-panel-title" className="mt-1 text-3xl font-bold text-ink">{node.title}</h2>
          <p className="mt-3 text-dim">{t.skills[node.key]}</p>
          <Heading>{t.related}</Heading>
          <Chips items={[...tags]} icons />
          {related.length > 0 && (
            <>
              <Heading>{t.relatedProjects}</Heading>
              <ul className="space-y-1 text-ink">{related.map((p) => <li key={p.slug}>▸ {p.title} <span className="text-dim">· {p.category[lang]}</span></li>)}</ul>
            </>
          )}
          {certs.length > 0 && (
            <>
              <Heading>{t.relatedCertificates}</Heading>
              <ul className="space-y-1 text-ink">{certs.slice(0, 6).map((c) => <li key={c.id}>▸ {c.title} <span className="text-dim">· {c.issuer}</span></li>)}</ul>
            </>
          )}
          <Actions><SectionButton label={t.viewInPortfolio} onClick={() => onSection("skills")} /></Actions>
        </>
      );
    }

    case "project": {
      const p = projects.find((x) => x.slug === item.ref)!;
      return (
        <>
          {p.thumbnail && (
            <div className="relative -mx-6 -mt-6 mb-6 aspect-video overflow-hidden border-b border-line md:-mx-8 md:-mt-8">
              <Image src={p.thumbnail} alt="" fill sizes="(min-width: 768px) 640px, 100vw" className="object-cover" />
            </div>
          )}
          <p className="font-mono text-xs text-neon">{p.category[lang]}</p>
          <h2 id="world-panel-title" className="mt-1 text-3xl font-bold text-ink">{p.title}</h2>
          <p className="mt-3 text-dim">{p.description[lang]}</p>
          <Heading>{t.stack}</Heading>
          <Chips items={p.stack} icons />
          {p.highlights.length > 0 && (
            <div className="mt-4"><Chips items={p.highlights.map((h) => h[lang])} /></div>
          )}
          {p.flow.length > 0 && (
            <>
              <Heading>{t.workflow}</Heading>
              <ol className="space-y-2">
                {p.flow.map((f, i) => (
                  <li key={f.en} className="flex items-center gap-3 text-ink"><span className="grid size-7 shrink-0 place-items-center rounded border border-neon/50 font-mono text-xs text-neon">{i + 1}</span>{f[lang]}</li>
                ))}
              </ol>
            </>
          )}
          {p.note && <p className="mt-5 border-l-2 border-neon/60 pl-3 text-sm text-dim">{p.note[lang]}</p>}
          <Actions>
            <a href={localePath(lang, `/projects/${p.slug}`)} data-sound-click="confirm" className="btn btn-primary min-h-11"><ExternalIcon size={16} aria-hidden /> {t.openProject}</a>
            <SectionButton label={t.viewInPortfolio} onClick={() => onSection("projects")} />
            {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-neon min-h-11"><GithubIcon /> GitHub <span className="sr-only">({newTab})</span></a>}
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-neon min-h-11"><ExternalIcon size={16} aria-hidden /> Demo <span className="sr-only">({newTab})</span></a>}
          </Actions>
        </>
      );
    }

    case "reserved":
      return (
        <div className="py-6 text-center">
          <Lock size={40} className="mx-auto text-danger" aria-hidden />
          <h2 id="world-panel-title" className="mt-4 text-3xl font-bold text-danger">{t.classified}</h2>
          <p className="mt-3 text-dim">{t.classifiedText}</p>
        </div>
      );

    case "experience":
      return <Timeline entry={experience.find((e) => e.id === item.ref)!} lang={lang} t={t} onSection={onSection} section="experience" />;

    case "education":
      return <Timeline entry={education.find((e) => e.id === item.ref)!} lang={lang} t={t} onSection={onSection} section="education" />;

    case "certificate": {
      const c = certificates.find((x) => x.id === item.ref)!;
      const src = `/images/certificates/${c.id}.webp`;
      const date = new Date(`${c.date}T00:00:00`).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" });
      return (
        <>
          <div className="overflow-hidden rounded border border-line bg-white/5">
            <Image src={src} alt={c.title} width={c.width} height={c.height} sizes="(min-width: 768px) 640px, 100vw" className="h-auto w-full" />
          </div>
          <p className="mt-5 font-mono text-xs uppercase text-neon">{c.category} · {c.kind}</p>
          <h2 id="world-panel-title" className="mt-1 text-2xl font-bold text-ink">{c.title}</h2>
          <p className="mt-1 text-dim">{c.issuer}</p>
          <p className="mt-1 font-mono text-sm text-ink">{t.issued}: {date}</p>
          {c.skills.length > 0 && (
            <>
              <Heading>{t.related}</Heading>
              <Chips items={c.skills} icons />
            </>
          )}
          <Actions>
            <SectionButton label={t.viewInPortfolio} onClick={() => onSection("certificates")} />
            <a href={src} target="_blank" rel="noopener noreferrer" className="btn btn-neon min-h-11"><ExternalIcon size={16} aria-hidden /> {t.fullSize} <span className="sr-only">({newTab})</span></a>
          </Actions>
        </>
      );
    }

    case "contact":
      return (
        <>
          <p className="font-mono text-xs text-neon">VH//SECURE_CHANNEL</p>
          <h2 id="world-panel-title" className="mt-1 text-3xl font-bold text-ink">{t.zones.contact}</h2>
          <Heading>{t.email}</Heading>
          {profile.email ? (
            <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center gap-2 font-mono text-lg text-ink hover:text-neon"><Mail size={18} className="text-neon" aria-hidden /> {profile.email}</a>
          ) : (
            <p className="text-dim">{pending}</p>
          )}
          <Heading>{t.social}</Heading>
          <ul className="grid gap-2 sm:grid-cols-2">
            {SOCIAL.map(({ key, label, Icon }) => {
              const href = profile.social[key];
              return (
                <li key={key}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 rounded border border-line bg-neon/5 px-3 text-ink transition-colors hover:border-neon/60 hover:text-neon">
                      <span className="text-neon"><Icon /></span> {label} <span className="sr-only">({newTab})</span>
                    </a>
                  ) : (
                    <span className="flex min-h-11 items-center gap-3 rounded border border-line px-3 text-dim"><Icon /> {label} ({pending})</span>
                  )}
                </li>
              );
            })}
          </ul>
          <Actions>
            <button type="button" onClick={() => onSection("contact")} data-sound-click="confirm" className="btn btn-primary min-h-11"><MessageSquare size={16} aria-hidden /> {t.contactForm}</button>
            <a href={profile.cv} download className="btn btn-neon min-h-11"><Download size={16} aria-hidden /> {t.downloadCv}</a>
          </Actions>
        </>
      );
  }
}

/** The information panel opened with E. Esc, the close button or E again returns to the world. */
export function InfoPanel(props: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tween = gsap.fromTo(el, { opacity: 0, y: 24, scale: 0.97, filter: "blur(6px)" }, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.35, ease: "power3.out" });
    return () => {
      tween.kill();
    };
  }, [props.id]);

  useEffect(() => {
    close.current?.focus({ preventScroll: true });
  }, [props.id]);

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-bg/55 p-3 backdrop-blur-[2px] md:justify-end md:p-6" onClick={(e) => e.target === e.currentTarget && closePanel()}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="world-panel-title"
        className="world-panel relative max-h-[calc(100svh-1.5rem)] w-full max-w-2xl overflow-y-auto rounded-xl border border-neon/40 bg-[#020a06]/92 p-6 shadow-[0_0_60px_rgba(0,255,136,.18)] md:max-h-[calc(100svh-3rem)] md:p-8"
      >
        <button
          ref={close}
          type="button"
          onClick={closePanel}
          aria-label={props.t.close}
          title={`${props.t.close} (Esc)`}
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-md border border-line bg-bg/80 text-ink hover:border-neon hover:text-neon"
        >
          <X size={18} aria-hidden />
        </button>
        <Content {...props} />
        <p className="mt-6 font-mono text-[0.7rem] text-dim">[Esc] {props.t.close}</p>
      </div>
    </div>
  );
}
