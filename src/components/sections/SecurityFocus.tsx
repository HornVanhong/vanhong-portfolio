import { FocusTabs } from "@/components/ui/FocusTabs";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types";
import { Section } from "./Section";

export function SecurityFocus({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.focus;
  return (
    <Section
      id="focus"
      heading={<SectionHeading id="focus" index="07" label={t.label} heading={t.heading} intro={t.intro} />}
    >
      <Reveal>
        <FocusTabs lang={lang} badge={t.badge} />
      </Reveal>
    </Section>
  );
}
