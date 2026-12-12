import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader, useSession } from '@tanstack/react-start/server';
import { redirect } from '@tanstack/react-router';
import { passwordMatches } from '@/lib/password';

type GateSession = { unlocked?: boolean };

function getSessionConfig() {
  return {
    password: process.env['SESSION_SECRET']!,
    name: 'xvolt-site-gate',
    maxAge: 60 * 60 * 24 * 7,
    cookie: { httpOnly: true, secure: true, sameSite: 'lax' as const, path: '/' },
  };
}

async function requireUnlocked() {
  const session = await useSession<GateSession>(getSessionConfig());
  if (!session.data.unlocked) throw redirect({ to: '/unlock' });
  setResponseHeader('cache-control', 'private, no-store');
}

export const unlockSite = createServerFn({ method: 'POST' })
  .inputValidator((data: { password: string }) => data)
  .handler(async ({ data }) => {
    const expected = process.env['SITE_PASSWORD'];
    if (!expected) throw new Error('SITE_PASSWORD is not set');
    if (!passwordMatches(data.password, expected)) return { ok: false as const };
    const session = await useSession<GateSession>(getSessionConfig());
    await session.update({ unlocked: true });
    return { ok: true as const };
  });

export const lockSite = createServerFn({ method: 'POST' }).handler(async () => {
  const session = await useSession<GateSession>(getSessionConfig());
  await session.clear();
  return { ok: true as const };
});

export const getHomeContent = createServerFn({ method: 'GET' }).handler(async () => {
  await requireUnlocked();
  return {
    eyebrow: 'Utah-based · Veteran-owned · Patent pending',
    titleLines: ['Long-Duration', 'Iron Flow', 'Energy Storage.'],
    intro: 'Abundant materials, non-flammable chemistry, and patent-pending electronic cell balancing, engineered for multi-decade service life.',
    targetNote: 'Multi-decade service life is a design target, not a proven result.',
    imageAlt: 'Illustrative energy infrastructure in Utah’s high-desert landscape',
    imageNote: 'Illustrative infrastructure · not an XVolt installation',
    credentials: ['Veteran-Owned Small Business', 'Registered on SAM.gov', 'NAICS 335911', 'Spanish Fork, Utah', 'Patent Pending'],
    approachEyebrow: 'A considered approach to energy storage',
    approachTitleLines: ['Grounded in chemistry.', 'Engineered for longevity.'],
    features: [
      { icon: 'shield', title: 'Safe Chemistry', label: 'NON-FLAMMABLE ELECTROLYTE', text: 'Water-based iron chemistry avoids thermal runaway associated with flammable battery electrolytes.' },
      { icon: 'layers', title: 'Abundant Materials', label: 'IRON, NOT LITHIUM OR COBALT', text: 'Built around abundant iron, without relying on lithium or cobalt for the active storage chemistry.' },
      { icon: 'refresh', title: 'Built to Last', label: 'NPJ ACTIVE BALANCING', text: 'Patent-pending electronic balancing is designed to reduce degradation and support a multi-decade service-life target.' },
    ],
    developmentTitle: 'Development, with validation at the center.',
    developmentText: 'Bench-scale demonstration cell under construction and test.',
  };
});

export const getTechnologyContent = createServerFn({ method: 'GET' }).handler(async () => {
  await requireUnlocked();
  return {
    eyebrow: 'Our technology', title: 'Iron chemistry. Electronic balancing.',
    intro: 'An all-iron flow battery architecture for stationary energy storage, paired with XVolt’s patent-pending Neutral Parallel Junction system.',
    chemistryEyebrow: 'The storage chemistry', chemistryTitleLines: ['How an all-iron', 'flow battery works.'],
    chemistryParagraphs: [
      'Iron-based electrolyte is stored in external tanks and circulated through a cell stack by pumps. During charging and discharging, electrochemical reactions change the state of the iron to store or release electrical energy.',
      'The tanks hold the electrolyte; the stack exchanges energy with the electrical circuit. This separates electrolyte storage from the cell stack’s power-conversion function.',
    ],
    circulation: 'Charge and discharge through electrolyte circulation',
    npjEyebrow: 'Patent-pending electronic balancing', npjTitleLines: ['Neutral Parallel', 'Junction (NPJ).'],
    npjLead: 'A proprietary, capacitor-based electronic board that actively manages cell output and balancing to reduce degradation.',
    npjDescription: 'NPJ is designed to manage electrical differences between cells as they operate. XVolt is developing and testing this approach as part of its iron flow architecture.',
    npjNote: 'Functional description only. Circuit details remain proprietary. Performance and lifetime targets have not yet been validated.',
    objectivesEyebrow: 'Development objectives', objectivesTitle: 'Design Targets', parameter: 'Parameter', designTarget: 'Design target', serviceLife: 'Service life', serviceLifeTarget: '50+ years', serviceLifeQualifier: '(design target)',
    objectivesNote: 'A development objective, not a demonstrated lifetime or performance result.',
    comparisonEyebrow: 'Stationary storage context', comparisonTitle: 'Iron flow and lithium-ion.',
    comparisonIntro: 'A qualitative comparison. Actual outcomes depend on system design and operating conditions.',
    comparisonHeaders: ['Consideration', 'Iron flow', 'Lithium-ion'],
    comparison: [
      ['Lifespan', 'Multi-decade service life is a design target; validation is pending.', 'Service life depends on chemistry, cycling, temperature, and operating conditions.'],
      ['Fire safety', 'Non-flammable, water-based iron electrolyte; no thermal runaway from the storage chemistry.', 'Some chemistries use flammable electrolytes and require thermal-runaway safeguards.'],
      ['Material supply', 'Iron-based active materials; no lithium or cobalt in the storage chemistry.', 'Lithium is required; other material needs vary by chemistry.'],
      ['Recyclability', 'Iron-based materials offer recovery potential; processes require assessment.', 'Recovery is possible through specialized processes; infrastructure varies.'],
    ],
  };
});

export const getDevelopmentContent = createServerFn({ method: 'GET' }).handler(async () => {
  await requireUnlocked();
  return {
    eyebrow: 'Development & validation', title: 'From bench cell to field system.', intro: 'A staged development program, with measured validation guiding each next step.',
    currentEyebrow: 'Current stage', currentTitle: 'Bench-scale demonstration.',
    currentParagraphs: [
      'The bench-scale demonstration cell is under construction and test. It incorporates the NPJ architecture and 300×400 mm graphite plates.',
      'The immediate focus is evaluating cell behavior and electronic balancing through controlled charge and discharge testing.',
    ],
    statusLabel: 'Status', status: 'Under construction and test', architectureLabel: 'Architecture', architecture: 'NPJ', platesLabel: 'Graphite plates', plates: '300×400 mm',
    roadmapEyebrow: 'A staged development path', roadmapTitle: 'Development roadmap', roadmap: ['Bench Demo Cell', 'Multi-Cell Stack', 'Pilot System', 'Commercial Units'], currentStage: 'Current stage', plannedStage: 'Planned stage',
    testEyebrow: 'Controlled measurement', testTitle: 'Test plan',
    testIntro: 'A programmable DC power supply and electronic load will support charge/discharge cycling, with automated data logging for efficiency and capacity retention.',
    testCards: [
      { icon: 'activity', title: 'Charge / discharge cycling', text: 'Controlled cycling using a programmable DC power supply and electronic load.' },
      { icon: 'database', title: 'Automated data logging', text: 'Data acquisition and controls software to record cell behavior during testing.' },
      { icon: 'clipboard', title: 'Efficiency & retention', text: 'Evaluation of efficiency and capacity retention as the test program progresses.' },
    ],
    resultsTitle: 'Test Results', resultsEmpty: 'Validation data will be published here as testing progresses.',
  };
});

export const getApplicationsContent = createServerFn({ method: 'GET' }).handler(async () => {
  await requireUnlocked();
  return {
    eyebrow: 'Intended applications', title: 'Storage where it matters.',
    intro: 'Long-duration stationary energy storage for distributed infrastructure, off-grid operations, and renewable energy systems.',
    applications: [
      { icon: 'telecom', name: 'Remote Telecom & Infrastructure', text: 'Intended to support reliable stored energy for remote communications and infrastructure sites.' },
      { icon: 'agriculture', name: 'Agriculture & Ranching', text: 'Intended to store locally generated energy for agricultural operations and ranch facilities.' },
      { icon: 'offgrid', name: 'Off-Grid Facilities', text: 'Intended to support stationary energy storage for facilities beyond the electrical grid.' },
      { icon: 'microgrids', name: 'Microgrids', text: 'Intended to integrate with local generation and loads as part of a microgrid.' },
      { icon: 'renewable', name: 'Renewable Firming', text: 'Intended to store renewable generation for use when solar or wind output declines.' },
    ],
    note: 'These are intended use cases, not validated deployments. Suitability will depend on system testing and site requirements.',
    pilotEyebrow: 'Pilot site hosting', pilotTitle: 'Have a site in mind?', pilotText: 'Discuss your operating environment and energy storage requirements.',
  };
});

export const getTeamContent = createServerFn({ method: 'GET' }).handler(async () => {
  await requireUnlocked();
  return {
    eyebrow: 'Our team', title: 'Inventors. Engineers. Builders.',
    intro: "XVolt's technology was developed by its three co-founders, inventors who bring decades of hands-on electrical, engineering, and systems experience.",
    founders: [
      { initials: 'RJ', name: 'Randy Johnson', role: 'Co-Founder & Chief Technology Officer', bio: "Inventor of XVolt's solar technology and principal architect of the patent-pending NPJ system. Brings extensive hands-on experience in electrical systems and power electronics. Leads cell and power electronics design." },
      { initials: 'LJ', name: 'Lagrand Johnson, M.D.', role: 'Co-Founder', bio: "Physician and inventor. Co-developer of XVolt's solar technology and the NPJ system. Contributes to research direction and technical development." },
      { initials: 'CT', name: 'Chris Taylor', role: 'Co-Founder & Director of Systems Integration', bio: 'U.S. Army veteran (1st Infantry Division) with 25+ years in software engineering (C#/.NET) and field experience in automotive and electrical systems and 3D scanning/CAD drafting. Leads data acquisition, controls software, and test automation.' },
    ],
  };
});

export const getPartnerContent = createServerFn({ method: 'GET' }).handler(async () => {
  await requireUnlocked();
  return {
    eyebrow: 'Partner with us', title: 'Build on a shared technical foundation.',
    intro: 'Connect around research, future pilot opportunities, or investment in long-duration iron flow energy storage.',
    pathways: [
      { id: 'research', title: 'Research Collaboration', heading: 'Advance the research together.', description: 'Discuss electrochemistry, cell characterization, electronic balancing, and test methods.' },
      { id: 'pilot', title: 'Pilot Site Hosting', heading: 'Discuss a potential pilot site.', description: 'Share your site environment, energy needs, and integration requirements for future pilot evaluation.' },
      { id: 'investors', title: 'Investors', heading: 'Start a technical conversation.', description: 'Discuss the development program, validation approach, and path toward stationary energy storage systems.' },
    ],
    glanceEyebrow: 'XVolt at a glance', glanceTitleLines: ['Development grounded', 'in evidence.'],
    facts: [
      { icon: 'flask', text: 'Bench-scale demonstration cell under construction and test.', detail: '' },
      { icon: 'circuit', text: 'Patent-pending NPJ electronic balancing.', detail: '' },
      { icon: 'shield', text: 'Veteran-Owned Small Business', detail: 'Registered on SAM.gov · NAICS 335911' },
      { icon: 'map', text: 'Spanish Fork, Utah', detail: '' },
    ],
  };
});
