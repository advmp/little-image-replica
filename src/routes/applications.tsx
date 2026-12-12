import { createFileRoute, Link } from '@tanstack/react-router';
import { RadioTower, Sprout, Building2, Network, Sun, ArrowUpRight } from 'lucide-react';
import { PageIntro, Reveal } from '@/components/site/layout';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/site-meta';
import { getApplicationsContent } from '@/lib/gate.functions';

export const Route = createFileRoute('/applications')({
  loader: () => getApplicationsContent(),
  head: () => pageHead('Applications', 'XVolt intended applications overview.'),
  component: Applications,
});

const applicationIcons = { telecom: RadioTower, agriculture: Sprout, offgrid: Building2, microgrids: Network, renewable: Sun };

function Applications() {
  const content = Route.useLoaderData();
  return <main><PageIntro eyebrow={content.eyebrow} title={content.title}><p>{content.intro}</p></PageIntro><section className="content-section"><div className="site-container"><Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{content.applications.map(({ icon, name, text }) => { const Icon = applicationIcons[icon as keyof typeof applicationIcons]; return <article key={name} className="rounded-lg border border-border bg-card p-8"><div className="feature-icon"><Icon /></div><h2 className="mt-7 text-xl font-semibold leading-snug text-primary">{name}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p></article>; })}</Reveal><p className="mt-7 text-xs leading-6 text-muted-foreground">{content.note}</p></div></section><section className="content-section border-t border-border bg-secondary/40"><div className="site-container flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><p className="eyebrow">{content.pilotEyebrow}</p><h2 className="section-heading mt-4">{content.pilotTitle}</h2><p className="mt-4 text-sm text-muted-foreground">{content.pilotText}</p></div><Button size="lg" asChild><Link to="/partner">Partner With Us <ArrowUpRight /></Link></Button></div></section></main>;
}
