import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight, ShieldCheck, Layers3, RefreshCw, MapPin, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/site/layout';
import { pageHead } from '@/lib/site-meta';
import { getHomeContent } from '@/lib/gate.functions';
import hero from '@/assets/utah-energy-infrastructure.webp.asset.json';

export const Route = createFileRoute('/')({
  loader: () => getHomeContent(),
  head: () => pageHead('Long-Duration Energy Storage', 'XVolt project overview.', hero.url),
  component: Home,
});

const featureIcons = { shield: ShieldCheck, layers: Layers3, refresh: RefreshCw };

function Home() {
  const content = Route.useLoaderData();
  return <main>
    <section className="home-hero">
      <img src={hero.url} alt={content.imageAlt} fetchPriority="high" />
      <div className="site-container hero-content">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1 className="mt-7">{content.titleLines.map((line, index) => <span key={line}>{line}{index < content.titleLines.length - 1 && <br className="hidden sm:block" />}</span>)}</h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-hero-muted">{content.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg" variant="hero"><Link to="/technology">Our Technology <ArrowUpRight /></Link></Button><Button asChild size="lg" variant="heroOutline"><Link to="/partner">Partner With Us <ArrowUpRight /></Link></Button></div>
        <p className="mt-7 flex items-center gap-2 text-xs text-hero-muted"><FlaskConical className="size-3.5" />{content.targetNote}</p>
      </div>
      <span className="absolute bottom-5 right-6 z-10 text-[10px] text-hero-muted">{content.imageNote}</span>
    </section>
    <section className="border-b border-border bg-secondary/50 py-5"><div className="site-container flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] font-medium text-muted-foreground">{content.credentials.map((item, index) => <span key={item} className={index === 0 || index === 3 ? 'flex items-center gap-2 text-primary' : ''}>{index === 0 && <ShieldCheck className="size-4 text-accent" />}{index === 3 && <MapPin className="size-3.5" />}{item}</span>)}</div></section>
    <section className="content-section"><div className="site-container"><Reveal>
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">{content.approachEyebrow}</p><h2 className="section-heading mt-4">{content.approachTitleLines[0]}<br />{content.approachTitleLines[1]}</h2></div><Link to="/technology" className="flex items-center gap-2 text-sm font-medium text-primary">Explore the technology <ArrowRight className="size-4 text-accent" /></Link></div>
      <div className="grid gap-5 md:grid-cols-3">{content.features.map(({ icon, title, label, text }) => { const Icon = featureIcons[icon as keyof typeof featureIcons]; return <article key={title} className="rounded-lg border border-border bg-card p-7"><div className="feature-icon"><Icon /></div><h3 className="mt-6 text-xl font-semibold text-primary">{title}</h3><p className="mt-3 text-[10px] font-semibold text-muted-foreground">{label}</p><p className="mt-4 text-sm leading-6 text-muted-foreground">{text}</p></article>; })}</div>
    </Reveal></div></section>
    <section className="border-t border-border bg-secondary/40 py-8"><div className="site-container flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div className="flex gap-4"><FlaskConical className="mt-1 size-5 shrink-0 text-accent" /><div><h2 className="text-sm font-semibold text-primary">{content.developmentTitle}</h2><p className="mt-2 text-sm text-muted-foreground">{content.developmentText}</p></div></div><Button variant="outline" asChild><Link to="/development">View Development <ArrowRight /></Link></Button></div></section>
  </main>;
}
