'use client';

import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { createElement } from 'react';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useContent } from '@/components/ContentProvider';
import { Link } from '@/components/LocaleLink';
import { getIcon } from '@/lib/icons';
import { Section, SectionHeader } from './section';

function BulletList({ items, icon: Icon = CheckCircle2 }: { items: string[]; icon?: typeof CheckCircle2 }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base text-foreground/80">
          <Icon className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function RoleIcon({ name, className }: { name: string; className?: string }) {
  return createElement(getIcon(name), { className, 'aria-hidden': true });
}

/** One open position (/careers/<id>): full details plus the application link. */
export function CareerRole({ id }: { id: string }) {
  const { careers, ui } = useContent();
  const t = ui.careers;
  const role = careers.roles.find((r) => r.id === id);
  if (!role) notFound();
  const others = careers.roles.filter((r) => r.id !== role.id);

  const apply = (
    <Button asChild size="lg" className="rounded-full px-7 hover:bg-accent hover:text-accent-foreground">
      <a href={role.applyUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.apply}: ${role.title}. ${t.opens}`}>
        {t.apply}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
    </Button>
  );

  return (
    <>
      {/* Dark banner in both themes, like the other page banners */}
      <header className="dark relative isolate flex min-h-[50vh] items-end overflow-hidden bg-background px-5 pb-14 pt-36 sm:px-10 sm:pb-20 md:px-14">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: `url('${role.image}')` }}
          role="img"
          aria-label={role.imageAlt}
        />
        <div className="absolute inset-0 -z-10 bg-background/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/30 via-transparent to-background/90" />
        <div className="mx-auto w-full max-w-7xl">
          <Link
            href="/careers#positions"
            className="mb-6 inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-[#e8b57d] focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.back}
          </Link>
          <div className="mb-5 flex flex-wrap items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-[#e8b57d]">
              <RoleIcon name={role.icon} className="size-6" />
            </span>
            <Badge variant="outline" className="rounded-full border-accent/50 bg-accent/15 font-normal text-foreground">
              {t.remote}
            </Badge>
            <Badge variant="outline" className="rounded-full border-foreground/30 bg-background/40 font-normal text-foreground">
              {t.unpaid}
            </Badge>
          </div>
          <h1 className="max-w-4xl font-fraunces text-4xl font-normal leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {role.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">{role.summary}</p>
          <div className="mt-8">{apply}</div>
        </div>
      </header>

      <Section id="role" divider={false}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <div>
              <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.about}</h2>
              <p className="text-lg leading-relaxed text-foreground/85">{role.overview}</p>
            </div>
            <div>
              <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.doing}</h2>
              <BulletList items={role.responsibilities} />
            </div>
            <div>
              <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.learn}</h2>
              <BulletList items={role.learn} icon={ArrowRight} />
            </div>
            <div>
              <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.requirements}</h2>
              <BulletList items={role.requirements} />
            </div>
            <div>
              <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.bonus}</h2>
              <BulletList items={role.bonus} icon={ArrowRight} />
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <Card className="gap-0 rounded-2xl border-border bg-card p-6 lg:sticky lg:top-28">
              <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.glance}</h2>
              <dl className="mb-8 divide-y divide-border rounded-xl border border-border text-sm">
                {[
                  [t.location, t.remote],
                  [t.hours, t.hoursValue],
                  [t.pay, t.payValue],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>

              <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.tools}</h2>
              <div className="flex flex-wrap gap-2">
                {role.tools.map((tool) => (
                  <Badge key={tool} variant="outline" className="rounded-full border-border font-normal text-foreground/75">
                    {tool}
                  </Badge>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-accent/40 bg-accent/10 p-4">
                <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium">{careers.notice.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-foreground/70">{careers.notice.body}</p>
                </div>
              </div>

              <h2 className="mb-4 mt-8 text-xs uppercase tracking-[0.2em] text-foreground/40">{t.process}</h2>
              <ol className="space-y-4">
                {careers.apply.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-accent/40 font-mono text-xs text-accent">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{s.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">{apply}</div>
            </Card>
          </aside>
        </div>
      </Section>

      <Section id="other-positions">
        <SectionHeader kicker={careers.rolesIntro.kicker} title={t.others} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {others.map((o) => {
            return (
              <Link
                key={o.id}
                href={`/careers/${o.id}`}
                className="group block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="h-full gap-0 overflow-hidden rounded-2xl border-border bg-card p-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/50">
                  <div
                    className="h-40 w-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${o.image}')` }}
                    role="img"
                    aria-label={o.imageAlt}
                  />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <span className="flex size-10 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                      <RoleIcon name={o.icon} className="size-5" />
                    </span>
                    <h3 className="font-fraunces text-xl font-normal leading-snug">{o.title}</h3>
                    <p className="text-sm leading-relaxed text-foreground/65">{o.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent">
                      {t.details}
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </Section>
    </>
  );
}
