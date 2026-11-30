'use client';

import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useContent } from '@/components/ContentProvider';
import { Link } from '@/components/LocaleLink';
import { Reveal } from '@/components/Reveal';
import { getIcon } from '@/lib/icons';
import { Section, SectionHeader } from './section';

/** Clear, up-front note that the internships are unpaid, plus what interns get. */
export function CareersPerks() {
  const { careers } = useContent();
  const { notice, perks } = careers;

  return (
    <Section id="perks" divider={false}>
      <div className="mb-14 flex items-start gap-4 rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
        <Info className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
        <div>
          <h2 className="font-fraunces text-xl font-normal sm:text-2xl">{notice.title}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground/80 sm:text-base">{notice.body}</p>
        </div>
      </div>

      <SectionHeader kicker={perks.kicker} title={perks.title} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {perks.items.map((p, i) => (
          <Reveal key={p.title} delay={i * 70}>
            <Card className="h-full gap-2 rounded-xl border-border bg-card p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <h3 className="font-fraunces text-lg font-normal leading-snug">{p.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-foreground/65">{p.desc}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** The four open positions. Each opens its own application form in a new tab. */
export function CareersRoles() {
  const { careers, ui } = useContent();
  const { rolesIntro, roles } = careers;
  const t = ui.careers;

  return (
    <Section id="positions">
      <SectionHeader kicker={rolesIntro.kicker} title={rolesIntro.title} description={rolesIntro.description} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {roles.map((role, i) => {
          const Icon = getIcon(role.icon);
          return (
            <Reveal key={role.id} delay={(i % 2) * 80}>
              <Card id={role.id} className="h-full gap-0 overflow-hidden rounded-2xl border-border bg-card p-0 transition-colors hover:border-accent/40">
                <div
                  className="h-48 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${role.image}')` }}
                  role="img"
                  aria-label={role.imageAlt}
                />
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <span className="flex size-12 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-wrap justify-end gap-2">
                    <Badge variant="outline" className="rounded-full border-accent/40 bg-accent/10 font-normal text-foreground/80">
                      {t.remote}
                    </Badge>
                    <Badge variant="outline" className="rounded-full border-border font-normal text-foreground/70">
                      {t.unpaid}
                    </Badge>
                  </div>
                </div>
                <h3 className="font-fraunces text-2xl font-normal">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70 sm:text-base">{role.summary}</p>
                <p className="mt-3 flex items-center gap-2 text-sm font-medium text-foreground/80">
                  <Clock className="size-4 text-accent" aria-hidden="true" />
                  {t.remote} · {t.hoursValue}
                </p>

                <h4 className="mb-3 mt-6 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.doing}</h4>
                <ul className="mb-8 space-y-2.5">
                  {role.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-foreground/75">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button asChild className="rounded-full hover:bg-accent hover:text-accent-foreground">
                    <Link href={`/careers/${role.id}`}>
                      {t.details}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full border-foreground/25 bg-transparent hover:border-accent hover:bg-transparent hover:text-accent">
                    <a href={role.applyUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.apply}: ${role.title}. ${t.opens}`}>
                      {t.apply}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/** How the application works, step by step, plus the privacy note. */
export function CareersApply() {
  const { careers, ui } = useContent();
  const { apply } = careers;
  const [before, after = ''] = ui.careers.privacy.split('{link}');

  return (
    <Section id="how-to-apply">
      <SectionHeader kicker={apply.kicker} title={apply.title} />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {apply.steps.map((s, i) => (
          <li key={s.title} className="flex gap-4 lg:flex-col lg:gap-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-background font-mono text-sm text-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="font-fraunces text-lg font-normal leading-snug">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-12 text-xs text-muted-foreground">
        {before}
        <Link href="/privacy" className="underline underline-offset-4 transition-colors hover:text-accent">
          {ui.careers.privacyLink}
        </Link>
        {after}
      </p>
    </Section>
  );
}

/** "We're hiring" strip on the home page. */
export function CareersBand() {
  const { home } = useContent();
  const c = home.careers;

  return (
    <Section id="careers-band">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-card p-8 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">{c.kicker}</p>
            <h2 className="font-fraunces text-3xl font-normal leading-tight tracking-tight sm:text-4xl">{c.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{c.description}</p>
          </div>
          <Button asChild size="lg" className="rounded-full px-7 hover:bg-accent hover:text-accent-foreground">
            <Link href="/careers">
              {c.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
