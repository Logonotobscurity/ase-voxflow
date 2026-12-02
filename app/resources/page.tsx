import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Code2, GraduationCap, MessageSquareText, Radio, Workflow } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChatWidget } from '@/components/ChatWidget';

export const metadata: Metadata = { title: 'Resources', description: 'Research threads, architecture references, product demos, and capability boundaries for Ase VOXFLOW.' };

const resources = [
  [BookOpen, 'Architecture overview', 'Review current workflow, control and delivery boundaries.', '/platform#architecture', 'REFERENCE'],
  [Code2, 'Visual builder', 'Edit and run the canonical graph through the current demo canvas.', '/app/canvas', 'BUILD'],
  [GraduationCap, 'Industry patterns', 'Explore illustrative process-orchestration starting points.', '/solutions', 'LEARN'],
  [MessageSquareText, 'Builder conversation', 'Contact the team about a workflow pattern or contribution.', 'mailto:hello@ase.africa?subject=Ase%20builder%20conversation', 'CONNECT'],
  [Workflow, 'Workflow gallery', 'Explore illustrative finance, people and operations starting points.', '/marketplace?category=Workflow%20Templates', 'DISCOVER'],
  [Radio, 'Capability status', 'Distinguish verified demo paths from roadmap integrations.', '#status', 'VERIFY'],
] as const;

const researchWorks = [
  {
    number: '01',
    status: 'PROTOTYPE REPOSITORY',
    title: 'PAL · Meaning-to-Action Intelligence',
    copy: 'A separate research prototype for code-switched speech: voice ingestion, semantic extraction, structured action plans, deterministic policy, human approval, and verification. Its execution adapters are mock implementations; end-to-end benchmark results are not yet published.',
    evidence: 'PAL currently reports its strongest demonstration on English–Swahili, with performance varying by language pair.',
    href: 'https://github.com/Logonotobscurity/pal',
    label: 'Inspect PAL repository',
  },
  {
    number: '02',
    status: 'RESEARCH THREAD',
    title: 'MIMO · Multi-intent, multi-output',
    copy: 'Researching how one utterance can contain several intents and produce separate, typed action proposals. Each proposal should retain its own evidence, dependencies, risk, and review requirement rather than being collapsed into one ambiguous command.',
    evidence: 'Not a connected runtime or shipped integration in Ase VOXFLOW.',
    href: '/company#research-threads',
    label: 'Read the research framing',
  },
  {
    number: '03',
    status: 'RESEARCH THREAD',
    title: 'Oro · Spoken interaction to workflow',
    copy: 'Exploring spoken language as an interface for expressing work, grounding the request, and routing it into a visible workflow graph that a person can inspect, edit, and approve.',
    evidence: 'Live speech capture and voice-to-canvas interaction are not currently connected in Ase VOXFLOW.',
    href: '/company#research-threads',
    label: 'Read the research framing',
  },
  {
    number: '04',
    status: 'ARCHITECTURE FOUNDATION',
    title: 'LOG_ON Agent OS · Accountable agent systems',
    copy: 'The wider governance and orchestration direction: identity, bounded capabilities, policy checks, explicit permission, human approval, execution evidence, audit, and evaluation.',
    evidence: 'Ase VOXFLOW implements parts of this pattern; it is not evidence that every Agent OS component is deployed.',
    href: '/platform#architecture',
    label: 'Inspect platform architecture',
  },
] as const;

const executionSteps = [
  {
    number: '01',
    title: 'Define the proposal contract',
    copy: 'Define a dedicated, versioned proposal-ingest contract alongside the text-only AgentCommand API. Carry PAL proposal IDs, structured intent, typed entities and constraints, exact action payload, evidence references, confidence, language metadata, provenance, and an idempotency key.',
  },
  {
    number: '02',
    title: 'Make VOXFLOW the authority',
    copy: 'Resolve the Ase actor and tenant inside VOXFLOW, using an explicit verified mapping for PAL workspaces. Treat upstream workspace IDs, role claims, model output, and PAL approval status as untrusted; VOXFLOW re-evaluates capability and policy independently.',
  },
  {
    number: '03',
    title: 'Create a reviewable workflow',
    copy: 'Convert supported proposals into draft workflows and VOXFLOW approval records. Ambiguous or low-confidence critical fields trigger clarification; consequential actions stop for a distinct approver. No executor runs at proposal intake.',
  },
  {
    number: '04',
    title: 'Prove the bridge before expanding',
    copy: 'Test contract conformance, tenant isolation, replay/idempotency, provenance, event/outbox atomicity, and failure paths with fixtures. Run PAL language-pair benchmarks before making accuracy claims or enabling external execution.',
  },
] as const;

export default function ResourcesPage() {
  return <><Header /><main>
    <section className="page-hero"><div className="container"><p className="eyebrow"><span className="eyebrow-dot" /> Inspect and evaluate</p><h1>Trace the platform from concept to evidence.</h1><p>Current architecture references, verified demo paths and illustrative patterns for evaluating Ase and shaping the next implementation increment.</p><div className="hero-actions"><Link className="btn btn-dark" href="#library">Browse the index</Link><Link className="btn btn-light" href="/app/canvas">Open the canvas <ArrowRight size={15} /></Link></div></div></section>

    <section className="section section-paper" id="library"><div className="container"><div className="section-head"><div><p className="eyebrow"><span className="eyebrow-dot" /> Resource index</p><h2 className="h2">Choose the next useful step.</h2></div><p className="lede">Each card opens a current product surface, architecture reference or direct conversation—not a promised integration.</p></div><div className="solutions-grid">{resources.map(([Icon, title, copy, href, type], index) => <article className="solution-card" key={title}><div className="solution-card-meta"><span>{String(index + 1).padStart(2, '0')} / {type}</span><span className="solution-card-icon"><Icon size={19} /></span></div><h3>{title}</h3><p>{copy}</p>{href.startsWith('mailto:') || href.startsWith('#') ? <a href={href}>Open resource <ArrowRight size={13} /></a> : <Link href={href}>Open resource <ArrowRight size={13} /></Link>}</article>)}</div></div></section>

    <section className="section" id="research">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> Research and development</p>
            <h2 className="h2">The work behind voice-to-action.</h2>
          </div>
          <p className="lede">These threads describe the research and prototypes informing Ase. They are deliberately separated from capabilities currently integrated into the VOXFLOW runtime.</p>
        </div>
        <div className="solutions-grid">
          {researchWorks.map((item) => (
            <article className="solution-card" key={item.number}>
              <div className="solution-card-meta">
                <span>{item.number} / {item.status}</span>
                <span className="solution-card-icon"><BookOpen size={19} /></span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <p className="muted" style={{ marginTop: 10, fontSize: 13 }}>{item.evidence}</p>
              <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
                {item.label} <ArrowRight size={13} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section section-paper" id="next-execution">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> Next execution direction</p>
            <h2 className="h2">Build the PAL → VOXFLOW proposal bridge.</h2>
          </div>
          <p className="lede">The next increment is not another voice visualizer or a second agent runtime. It is a narrow, testable handoff from PAL’s structured meaning and action proposals into VOXFLOW’s existing workflow and governance boundary.</p>
        </div>
        <div className="solutions-grid">
          {executionSteps.map((step) => (
            <article className="solution-card" key={step.number}>
              <div className="solution-card-meta">
                <span>{step.number} / EXECUTION STEP</span>
                <span className="solution-card-icon"><Workflow size={19} /></span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
        <p className="lede" style={{ marginTop: 24 }}>
          <strong>Boundary to preserve:</strong> PAL supplies speech, meaning, evidence, and a candidate action proposal. VOXFLOW is the system of record for Ase identity, tenant scope, final policy, approval, execution, and verification. PAL's internal approval is evidence only; it must never silently authorize a VOXFLOW action.
        </p>
      </div>
    </section>

    <section className="section section-cream"><div className="container"><div className="market-split"><div><p className="eyebrow"><span className="eyebrow-dot" /> Scripted preview</p><h2 className="h2">Voice-command proposal flow.</h2><p className="lede">Inspect how a text command can become a bounded proposal with visible policy and approval states. Recording, transcription and synthesis providers are not connected.</p><Link className="btn btn-dark" href="/app/voice">Open Voice Studio <ArrowRight size={14} /></Link></div><div className="personality-preview resource-preview"><div className="aura"><div className="aura-center" /></div><div className="preview-code"><span>preview://voice-command-flow</span></div></div></div></div></section>

    <section className="section section-ink" id="status"><div className="container"><div className="section-head"><div><p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Capability boundary</p><h2 className="h2">Know what has evidence.</h2></div><p className="lede">These labels describe implementation evidence in this repository—not live production availability, uptime or external-provider health.</p></div><div className="status-grid">{[['Canonical workflow runtime', 'VERIFIED IN MEMORY DEMO'], ['Text voice classification', 'VERIFIED IN MEMORY DEMO'], ['Liveblocks canvas CRDT', 'NOT INTEGRATED'], ['Mobile Socket.io sync', 'NOT INTEGRATED']].map(([name, state]) => <div key={name}><i /><strong>{name}</strong><span>{state}</span></div>)}</div></div></section>
  </main><Footer /><ChatWidget /></>;
}
