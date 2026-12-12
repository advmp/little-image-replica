import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, Reveal } from '@/components/site/layout';
import { pageHead } from '@/lib/site-meta';
import { getTeamContent } from '@/lib/gate.functions';

export const Route = createFileRoute('/team')({
  loader: () => getTeamContent(),
  head: () => pageHead('Team', 'XVolt team overview.'),
  component: Team,
});

function Team() {
  const content = Route.useLoaderData();
  return <main><PageIntro eyebrow={content.eyebrow} title={content.title}><p>{content.intro}</p></PageIntro><section className="content-section"><div className="site-container"><Reveal className="grid gap-6 lg:grid-cols-3">{content.founders.map(founder => <article key={founder.name} className="rounded-lg border border-border bg-card p-8"><div className="flex size-20 items-center justify-center rounded-full border border-border bg-secondary text-2xl font-medium text-primary" aria-label={`${founder.name} initials`}>{founder.initials}</div><h2 className="mt-7 text-xl font-semibold text-primary">{founder.name}</h2><p className="mt-3 min-h-12 text-xs font-medium leading-6 text-accent">{founder.role}</p><div className="my-6 h-px bg-border" /><p className="text-sm leading-7 text-muted-foreground">{founder.bio}</p></article>)}</Reveal></div></section></main>;
}
