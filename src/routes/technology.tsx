import { createFileRoute } from '@tanstack/react-router';
import { CircuitBoard, ArrowDownUp } from 'lucide-react';
import { PageIntro, Reveal } from '@/components/site/layout';
import { FlowDiagram } from '@/components/site/flow-diagram';
import { pageHead } from '@/lib/site-meta';
import { getTechnologyContent } from '@/lib/gate.functions';

export const Route = createFileRoute('/technology')({
  loader: () => getTechnologyContent(),
  head: () => pageHead('Technology', 'XVolt technology overview.'),
  component: Technology,
});

function Technology() {
  const content = Route.useLoaderData();
  return <main><PageIntro eyebrow={content.eyebrow} title={content.title}><p>{content.intro}</p></PageIntro>
    <section className="content-section"><div className="site-container grid items-center gap-12 lg:grid-cols-2"><Reveal><p className="eyebrow">{content.chemistryEyebrow}</p><h2 className="section-heading mt-4">{content.chemistryTitleLines[0]}<br />{content.chemistryTitleLines[1]}</h2>{content.chemistryParagraphs.map((paragraph, index) => <p key={paragraph} className={`${index === 0 ? 'mt-6' : 'mt-4'} text-sm leading-7 text-muted-foreground`}>{paragraph}</p>)}<div className="mt-6 flex items-center gap-3 text-sm text-primary"><ArrowDownUp className="size-5 text-accent" />{content.circulation}</div></Reveal><FlowDiagram /></div></section>
    <section className="content-section border-y border-border bg-secondary/40"><div className="site-container grid gap-10 lg:grid-cols-[1fr_1.2fr]"><div><div className="feature-icon"><CircuitBoard /></div><p className="eyebrow mt-6">{content.npjEyebrow}</p><h2 className="section-heading mt-4">{content.npjTitleLines[0]}<br />{content.npjTitleLines[1]}</h2></div><Reveal><p className="text-base leading-8 text-primary">{content.npjLead}</p><p className="mt-5 text-sm leading-7 text-muted-foreground">{content.npjDescription}</p><p className="mt-5 text-xs leading-6 text-muted-foreground">{content.npjNote}</p></Reveal></div></section>
    <section className="content-section"><div className="site-container"><p className="eyebrow">{content.objectivesEyebrow}</p><h2 className="section-heading mt-4">{content.objectivesTitle}</h2><div className="mt-7 overflow-x-auto rounded-lg border border-border"><table className="data-table"><thead><tr><th scope="col">{content.parameter}</th><th scope="col">{content.designTarget}</th></tr></thead><tbody><tr><th scope="row">{content.serviceLife}</th><td><span className="font-semibold text-primary">{content.serviceLifeTarget}</span> <span className="text-muted-foreground">{content.serviceLifeQualifier}</span></td></tr></tbody></table></div><p className="mt-4 text-xs text-muted-foreground">{content.objectivesNote}</p></div></section>
    <section className="content-section border-t border-border"><div className="site-container"><p className="eyebrow">{content.comparisonEyebrow}</p><h2 className="section-heading mt-4">{content.comparisonTitle}</h2><p className="mt-4 text-sm text-muted-foreground">{content.comparisonIntro}</p><div className="mt-7 overflow-x-auto rounded-lg border border-border"><table className="data-table"><thead><tr>{content.comparisonHeaders.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{content.comparison.map(([name, iron, lithium]) => <tr key={name}><th scope="row">{name}</th><td>{iron}</td><td>{lithium}</td></tr>)}</tbody></table></div></div></section>
  </main>;
}
