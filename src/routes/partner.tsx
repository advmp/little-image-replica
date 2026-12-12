import { createFileRoute } from '@tanstack/react-router';
import { FlaskConical, MapPin, ShieldCheck, CircuitBoard } from 'lucide-react';
import { PageIntro } from '@/components/site/layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PartnerForm } from '@/components/site/partner-form';
import { pageHead } from '@/lib/site-meta';
import { getPartnerContent } from '@/lib/gate.functions';

export const Route = createFileRoute('/partner')({
  loader: () => getPartnerContent(),
  head: () => pageHead('Partner With Us', 'XVolt partnership overview.'),
  component: Partner,
});

const factIcons = { flask: FlaskConical, circuit: CircuitBoard, shield: ShieldCheck, map: MapPin };

function Partner() {
  const content = Route.useLoaderData();
  return <main><PageIntro eyebrow={content.eyebrow} title={content.title}><p>{content.intro}</p></PageIntro><section className="content-section"><div className="site-container grid gap-12 lg:grid-cols-[1.65fr_1fr]"><Tabs defaultValue="research" className="min-w-0"><TabsList className="partner-tabs" aria-label="Partnership interests">{content.pathways.map(path => <TabsTrigger key={path.id} value={path.id} className="partner-tab">{path.title}</TabsTrigger>)}</TabsList>{content.pathways.map(path => <TabsContent key={path.id} value={path.id} className="pt-7"><h2 className="text-2xl font-medium text-primary">{path.heading}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{path.description}</p><PartnerForm kind={path.id} /></TabsContent>)}</Tabs><aside className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-4"><p className="eyebrow">{content.glanceEyebrow}</p><h2 className="mt-5 text-xl font-medium text-primary">{content.glanceTitleLines[0]}<br />{content.glanceTitleLines[1]}</h2><ul className="mt-7 space-y-6 text-sm text-muted-foreground">{content.facts.map(({ icon, text, detail }) => { const Icon = factIcons[icon as keyof typeof factIcons]; return <li key={text} className="flex items-start gap-3"><Icon className="size-5 shrink-0 text-accent" /><span>{text}{detail && <span className="mt-1 block text-xs">{detail}</span>}</span></li>; })}</ul></aside></div></section></main>;
}
