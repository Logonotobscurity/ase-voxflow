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
    focus: 'Code-switched meaning: especially Yorùbá and Nigerian Pidgin, including expressions where intent is carried by context rather than a literal word-for-word translation.',
    copy: 'PAL is the language-to-action research line. It explores how an utterance can be interpreted, grounded into entities and constraints, and represented as a structured candidate action with evidence. The intended output is not an unreviewed instruction; it is a proposal that a workflow system can inspect.',
    evidence: 'The PAL repository is available; its strongest reported demonstration has been English–Swahili, with performance varying by language pair. Execution adapters are mock implementations and published end-to-end benchmark results are not yet available. Yorùbá and Nigerian Pidgin remain important research focus areas, not verified capability claims.',
    href: 'https://github.com/Logonotobscurity/pal',
    label: 'Inspect PAL repository',
  },
  {
    number: '02',
    status: 'SPEECH ENGINEERING THREAD',
    title: 'Sahara CodeSwitch · Speech and transcription',
    focus: 'A code-switching speech path for English, Nigerian Pidgin and Yorùbá, with attention to mixed-language utterances rather than treating each language as an isolated input.',
    copy: 'This work investigates the speech layer that precedes meaning extraction: audio input, transcription hypotheses, language/code-switch boundaries, and the information that must survive into downstream interpretation. The related wwhisper repository records speech/transcription experimentation.',
    evidence: 'The repository and challenge work are research artefacts. They do not establish a live speech provider, verified word-error rates, device coverage, or a production transcription service inside VOXFLOW.',
    href: 'https://github.com/Logonotobscurity/wwhisper',
    label: 'Inspect speech experiments',
  },
  {
    number: '03',
    status: 'RESEARCH FRAMEWORK',
    title: 'CIE + DAPF · Meaning, context and action planning',
    focus: 'Preserving what a speaker intends across code-switching, indirect phrasing, local expressions, omitted context and ambiguous references.',
    copy: 'These research constructs sit between raw transcript and action proposal. The aim is to separate what was said from what is understood, what is inferred, and what remains unknown; then compose a typed proposal with explicit entities, constraints, missing fields and clarification needs.',
    evidence: 'This is a research framework, not an NLP service currently connected to Ase VOXFLOW. Critical-field uncertainty should produce a clarification request, not a guessed value.',
    href: '/company#research-threads',
    label: 'Read the research framing',
  },
  {
    number: '04',
    status: 'RESEARCH THREAD',
    title: 'MIMO · Multi-intent, multi-output',
    focus: 'One utterance may contain several requests, dependencies or intended outcomes.',
    copy: 'MIMO explores decomposing a compound utterance into separate, typed proposals. Each proposed action should retain its own target, constraints, evidence, dependency, risk and review requirement. The user should be able to edit, reorder, accept or reject proposals individually.',
    evidence: 'MIMO is not a connected runtime or shipped VOXFLOW integration. Multi-intent precision, dependency resolution and safe composition still require explicit evaluation.',
    href: '/company#research-threads',
    label: 'Read the research framing',
  },
  {
    number: '05',
    status: 'RESEARCH THREAD',
    title: 'Oro · The spoken word as an interface',
    focus: 'Moving from spoken expression to a visible, editable representation of work.',
    copy: 'Oro investigates the interaction layer: a person expresses a task naturally, the system shows what it understood, and the person can correct the interpretation before it becomes a workflow proposal. The interface should expose the path from utterance to structured intent instead of hiding that transformation. This connects to the wider Companion & Action platform framing: conversational interaction helps a person express intent, while the action layer remains reviewable and governed.',
    evidence: 'Live capture, grounding and voice-to-canvas interaction are not currently connected in Ase VOXFLOW.',
    href: '/company#research-threads',
    label: 'Read the research framing',
  },
  {
    number: '06',
    status: 'EDGE ARCHITECTURE DIRECTION',
    title: 'OMI Edge Ear · Voice beyond the browser',
    focus: 'A proposed edge-to-action path: BLE/Wi-Fi capture, PAL Mobile Gateway, Sahara speech processing, Meaning-to-Action Kernel 2.1, then a composed voice/action experience.',
    copy: 'This architecture explores how an edge device could hand voice input to a mobile gateway, preserve the speech and language evidence, and pass a candidate meaning/action representation into the wider system. Composer’s Voice Twin is part of this interaction direction.',
    evidence: 'Treat this as an architecture direction, not a tested hardware integration. Device capture, BLE/Wi-Fi transport, gateway reliability, latency, offline behaviour and end-to-end accuracy have not been demonstrated by the VOXFLOW app.',
    href: '/company#research-threads',
    label: 'Read the architecture context',
  },
  {
    number: '07',
    status: 'ARCHITECTURE FOUNDATION',
    title: 'LOG_ON Agent OS · Accountable agent systems',
    focus: 'An execution-kernel-based agent platform with governance, security and orchestration above the runtime.',
    copy: 'The architecture separates intake, memory, policy, orchestration, planning, permission, action, validation, human approval, execution, audit, evaluation and learning. Tool calls are treated as untrusted boundaries; an agent’s technical ability is not permission to act.',
    evidence: 'The architecture informs VOXFLOW’s approval and control model. It does not mean every Agent OS module, sandbox, connector or production control is deployed in this demo.',
    href: '/platform#architecture',
    label: 'Inspect platform architecture',
  },
  {
    number: '08',
    status: 'RELATED RESEARCH OUTPUT',
    title: 'Prompt Protocol Atlas',
    focus: 'A research and writing thread for making prompt structure, protocol choices and interaction assumptions easier to inspect.',
    copy: 'This work belongs in the broader LOG_ON research trail because action systems need explicit context and constraints—not only a fluent natural-language response. It is a related research output, not a VOXFLOW runtime dependency.',
    evidence: 'DOI: 10.1145/3773292. The research connection is conceptual; no direct software integration is claimed here.',
    href: 'https://doi.org/10.1145/3773292',
    label: 'Open DOI record',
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

const researchPipeline = [
  {
    number: '01',
    title: 'Capture and preserve the signal',
    copy: 'OMI Edge Ear / device input → PAL Mobile Gateway. Preserve the original audio or transcript reference, timestamps, source metadata and capture conditions where consent and retention policy permit.',
  },
  {
    number: '02',
    title: 'Transcribe code-switched speech',
    copy: 'Sahara CodeSwitch explores the speech layer for English, Nigerian Pidgin and Yorùbá. A transcript is evidence about the utterance, not proof that the intended action has been understood.',
  },
  {
    number: '03',
    title: 'Resolve meaning and compose proposals',
    copy: 'PAL with the CIE/DAPF research line turns language, context and entities into candidate meaning. MIMO handles compound requests as multiple proposals. Oro shapes how the person sees and corrects that interpretation.',
  },
  {
    number: '04',
    title: 'Keep execution authority in VOXFLOW',
    copy: 'A versioned proposal contract hands candidates to VOXFLOW. VOXFLOW resolves tenant and actor identity, re-checks policy, requests clarification when critical fields are uncertain, and requires its own distinct approval before consequential execution.',
  },
] as const;

 = [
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
          <p className="lede">This is the research landscape behind the product: language and speech experiments, interaction research, multi-intent composition, edge architecture, and the accountable execution model. Each item is labelled by its current evidence state. None should be read as a claim that the full research pipeline is already integrated into VOXFLOW.</p>
        </div>
        <div className="solutions-grid">
          {researchWorks.map((item) => (
            <article className="solution-card" key={item.number}>
              <div className="solution-card-meta">
                <span>{item.number} / {item.status}</span>
                <span className="solution-card-icon"><BookOpen size={19} /></span>
              </div>
              <h3>{item.title}</h3>
              <p><strong>Research focus:</strong> {item.focus}</p>
              <p>{item.copy}</p>
              <p className="muted" style={{ marginTop: 10, fontSize: 13 }}>{item.evidence}</p>
              <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
                {item.label} <ArrowRight size={13} />
              </a>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 40 }}>
          <div className="section-head">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot" /> Research architecture</p>
              <h2 className="h2">From edge signal to governed action.</h2>
            </div>
            <p className="lede">The following is the intended research hand-off, not a deployed end-to-end pipeline. Each boundary needs its own evidence, failure handling and tests.</p>
          </div>
          <div className="solutions-grid">
            {researchPipeline.map((step) => (
              <article className="solution-card" key={step.number}>
                <div className="solution-card-meta">
                  <span>{step.number} / RESEARCH STAGE</span>
                  <span className="solution-card-icon"><Workflow size={19} /></span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
          <p className="lede" style={{ marginTop: 24 }}>
            <strong>Research rule:</strong> keep the original utterance, inferred meaning, structured proposal and authorized action distinguishable. A language model may propose; only the governed runtime may authorize.
          </p>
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
