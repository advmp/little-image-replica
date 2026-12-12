import { createFileRoute, Link } from '@tanstack/react-router';
import { FlaskConical, Activity, Database, ClipboardList, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageIntro, Reveal } from '@/components/site/layout';
import { pageHead } from '@/lib/site-meta';
import { getDevelopmentContent } from '@/lib/gate.functions';

export const Route = createFileRoute('/development')({
  loader: () => getDevelopmentContent(),
  head: () => pageHead('Development', 'XVolt development overview.'),
  component: Development,
});

const testIcons = { activity: Activity, database: Database, clipboard: ClipboardList };

function Development() {
  const content = Route.useLoaderData();
  return <main><PageIntro eyebrow={content.eyebrow} title={content.title}><p>{content.intro}</p></PageIntro>
    <section className="content-section"><div className="site-container grid gap-12 lg:grid-cols-[1.2fr_1fr]"><div><p className="eyebrow">{content.currentEyebrow}</p><h2 className="section-heading mt-4">{content.currentTitle}</h2>{content.currentParagraphs.map((paragraph, index) => <p key={paragraph} className={`${index === 0 ? 'mt-6' : 'mt-4'} text-sm leading-7 text-muted-foreground`}>{paragraph}</p>)}</div><div className="border-l-2 border-accent bg-secondary/50 p-8"><FlaskConical className="size-7 text-accent" /><p className="mt-5 text-xs font-semibold uppercase text-muted-foreground">{content.statusLabel}</p><h3 className="mt-2 text-xl font-medium text-primary">{content.status}</h3><dl className="mt-6 space-y-3 text-sm"><div className="flex justify-between gap-3 border-t border-border pt-3"><dt className="text-muted-foreground">{content.architectureLabel}</dt><dd className="font-medium text-primary">{content.architecture}</dd></div><div className="flex justify-between gap-3 border-t border-border pt-3"><dt className="text-muted-foreground">{content.platesLabel}</dt><dd className="font-medium text-primary">{content.plates}</dd></div></dl></div></div></section>
    <section className="content-section border-y border-border bg-secondary/30"><div className="site-container"><p className="eyebrow">{content.roadmapEyebrow}</p><h2 className="section-heading mt-4">{content.roadmapTitle}</h2><ol className="roadmap">{content.roadmap.map((step, index) => <li key={step} className={`roadmap-step ${index === 0 ? 'current' : ''}`}><div className="roadmap-dot" /><div><h3 className="text-sm font-semibold text-primary">{step}</h3><p className={`mt-2 text-xs ${index === 0 ? 'text-accent' : 'text-muted-foreground'}`}>{index === 0 ? content.currentStage : content.plannedStage}</p></div></li>)}</ol></div></section>
    <section className="content-section"><div className="site-container"><p className="eyebrow">{content.testEyebrow}</p><h2 className="section-heading mt-4">{content.testTitle}</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{content.testIntro}</p><Reveal className="mt-8 grid gap-6 md:grid-cols-3">{content.testCards.map(({ icon, title, text }) => { const Icon = testIcons[icon as keyof typeof testIcons]; return <article key={title} className="rounded-lg border border-border bg-card p-6"><div className="feature-icon"><Icon /></div><h3 className="mt-5 text-base font-semibold text-primary">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></article>; })}</Reveal></div></section>
    <section className="content-section border-t border-border"><div className="site-container"><h2 className="section-heading">{content.resultsTitle}</h2><div className="mt-7 flex flex-col items-center border-y border-dashed border-border py-12 text-center"><ClipboardList className="size-8 text-muted-foreground" strokeWidth={1.3} /><p className="mt-5 text-sm text-muted-foreground">{content.resultsEmpty}</p></div><div className="mt-7 flex justify-end"><Button asChild variant="outline"><Link to="/partner">Research Collaboration <ArrowUpRight /></Link></Button></div></div></section>
  </main>;
}
