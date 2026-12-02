import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, ShieldCheck, User, Workflow, Link2, Play } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChatWidget } from '@/components/ChatWidget';

export const metadata: Metadata = {
  title: 'Company',
  description: 'Oluwamayowa Adebola Logo (LOG_ON) developed the Ase VOXFLOW demo. This page explains who did the work, how the pages link, and what each demo actually proves.',
};

const pageMap = [
  ['/', 'Home', 'Tension framing of the visible approval vs. durable production gap.'],
  ['/platform', 'Platform', 'What the graph, bounded execution, and fail-closed boundaries currently prove.'],
  ['/app/vendor-onboarding', 'Vendor onboarding', 'Structured sample intake that pauses for a distinct demo approver.'],
  ['/app/approvals', 'Approver inbox', 'A separate demo actor decides; the requester can inspect the outcome in the demo flow.'],
  ['/app/canvas', 'Visual canvas', 'Edit and run a workflow graph. Unique IDs; pauses at human approval.'],
  ['/marketplace', 'Marketplace', 'Curated starting points. Each opens a demo that seeds the canvas.'],
  ['/solutions', 'Solutions', 'Industry patterns as questions, not installed integrations.'],
  ['/resources', 'Resources', 'Architecture notes and capability boundaries.'],
  ['/pages', 'All pages', 'Directory of every route.'],
];

export default function CompanyPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow"><span className="eyebrow-dot" /> About Ase</p>
            <h1>Voice to action, in the language you already use.</h1>
            <p>Ase is being developed toward workflows that can accept intent expressed in English, Pidgin, Yorùbá, Hausa, Igbo, and other African languages. This multilingual voice capability is a research direction, not a shipped integration. The current executable proof is narrower: a structured vendor request, a distinct approver, and an inspectable decision record. Live speech capture, multilingual speech or intent recognition, durable production identity and storage, and external fulfilment are not connected. Designing and sharing reusable flows is the marketplace direction.</p>
            <div className="hero-actions">
              <Link className="btn btn-dark" href="/app/vendor-onboarding">Start vendor onboarding <ArrowRight size={15} /></Link>
              <Link className="btn btn-light" href="/pages">See all pages</Link>
            </div>
          </div>
        </section>

        <section className="section section-paper">
          <div className="container">
            <div className="market-split">
              <div>
                <p className="eyebrow"><span className="eyebrow-dot" /> Who did the work</p>
                <h2 className="h2">Oluwamayowa Adebola Logo</h2>
                <p className="lede">Founder of LOG_ON AI Solution Agency. Applied AI and agentic systems engineer. Developed the Ase VOXFLOW canvas, vendor onboarding intake, approver inbox, session identity, and the copy that names the gap between a visible decision and a durable production system.</p>
                <p style={{ marginTop: 12, color: 'var(--muted)', fontSize: 14 }}>Nigeria · GitHub: <a href="https://github.com/Logonotobscurity" style={{ textDecoration: 'underline' }}>github.com/Logonotobscurity</a></p>
                <p style={{ marginTop: 8, fontSize: 13, lineHeight: 1.5 }}>Background in applied AI systems, agentic workflows, AI assurance, and IT operations. The VOXFLOW work applies that practice: explicit approval gates, traceable decisions, and fail-closed boundaries until adapters are verified.</p>
              </div>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="card-icon"><User size={20} /></span>
                <h3>What this demo proves</h3>
                <ul style={{ margin: '12px 0 0', paddingLeft: 18, fontSize: 14, lineHeight: 1.6 }}>
                  <li>A builder can submit a structured vendor request.</li>
                  <li>A different actor can approve or reject it.</li>
                  <li>The requester can see the decision and history.</li>
                  <li>The graph, intake, and approval are inspectable.</li>
                </ul>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>It does not yet prove production identity, durable multi-tenant storage, or external fulfilment.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="eyebrow"><span className="eyebrow-dot" /> How the pages link</p>
            <h2 className="h2">From preamble to the loop.</h2>
            <div className="card-grid" style={{ marginTop: 32 }}>
              {pageMap.map(([href, title, copy]) => (
                <article className="value-card" key={href} style={{ minHeight: 'auto' }}>
                  <span className="card-icon"><Link2 size={18} /></span>
                  <h3><Link href={href}>{title}</Link></h3>
                  <p>{copy}</p>
                  <Link className="text-link" href={href}>Open {title} <ArrowRight size={14} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-paper">
          <div className="container">
            <p className="eyebrow"><span className="eyebrow-dot" /> Demo functionalities</p>
            <h2 className="h2">What each demo surface does.</h2>
            <div className="card-grid" style={{ marginTop: 32, gridTemplateColumns: '1fr 1fr' }}>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="card-icon"><Workflow size={18} /></span>
                <h3>Canvas demo</h3>
                <p>Edit nodes, save a workflow in the configured demo runtime, and run it. The flow can pause at a human-approval node and return an approvalId for the demo approver inbox.</p>
                <Link className="text-link" href="/app/canvas">Open canvas <ArrowRight size={14} /></Link>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="card-icon"><Play size={18} /></span>
                <h3>Marketplace demos</h3>
                <p>Each listing is a starting pattern. Clicking it opens a popup that explains what the demo seeds and what it does not claim. Then it opens the canvas with that template.</p>
                <Link className="text-link" href="/marketplace">Browse marketplace <ArrowRight size={14} /></Link>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="card-icon"><User size={18} /></span>
                <h3>Vendor onboarding</h3>
                <p>Structured sample intake with local identifier fields. Submit creates a demo workflow that pauses for a distinct approver. The session switcher changes the demo actor in this browser.</p>
                <Link className="text-link" href="/app/vendor-onboarding">Start onboarding <ArrowRight size={14} /></Link>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="card-icon"><ShieldCheck size={18} /></span>
                <h3>Approver inbox</h3>
                <p>Lists pending approval requests with vendor context. The configured demo approver can approve or reject; the requester can reload the execution to inspect the decision while the demo process remains available.</p>
                <Link className="text-link" href="/app/approvals">Open inbox <ArrowRight size={14} /></Link>
              </article>
            </div>
          </div>
        </section>


        <section className="section section-paper" id="research-threads">
          <div className="container">
            <p className="eyebrow"><span className="eyebrow-dot" /> Research threads</p>
            <h2 className="h2">From spoken expression to accountable action.</h2>
            <p className="lede">The LOG_ON research programme is not one monolithic voice agent. It is a set of connected investigations into speech, local-language meaning, compound intent, edge interaction and governed execution. The target path is signal → transcript → meaning → proposal → authorization → action and evidence. These workstreams have different maturity levels and are not all integrated into Ase VOXFLOW.</p>

            <div className="card-grid" style={{ marginTop: 32 }}>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-orange">PROTOTYPE REPOSITORY</span>
                <h3>PAL · Meaning-to-Action Intelligence</h3>
                <p>PAL explores how meaning survives code-switching and local expression, with Yorùbá and Nigerian Pidgin as important focus areas. It aims to move beyond literal translation: preserve the utterance, identify context and entities, distinguish inference from certainty, and produce a structured candidate action.</p>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>The repository exists; its strongest reported demonstration has been English–Swahili, with variation by language pair. Execution adapters are mock implementations and end-to-end benchmark results are not yet published. Yorùbá and Nigerian Pidgin remain important research focus areas.</p>
                <a className="text-link" href="https://github.com/Logonotobscurity/pal" target="_blank" rel="noreferrer">Inspect PAL <ArrowRight size={14} /></a>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-orange">SPEECH ENGINEERING</span>
                <h3>Sahara CodeSwitch + wwhisper</h3>
                <p>This line investigates the speech layer before semantic interpretation: audio input, transcription hypotheses, language boundaries and code-switched phrases. The goal is to keep mixed-language speech intelligible to downstream meaning systems rather than forcing every phrase into a single-language assumption.</p>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>The work includes challenge and repository experimentation; it does not establish a live provider, verified error rates or a production transcription service in VOXFLOW.</p>
                <a className="text-link" href="https://github.com/Logonotobscurity/wwhisper" target="_blank" rel="noreferrer">Inspect speech experiments <ArrowRight size={14} /></a>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-purple">RESEARCH FRAMEWORK</span>
                <h3>CIE + DAPF</h3>
                <p>These research constructs address what happens between transcript and action: interpreting local expressions, resolving references, carrying context across turns, and planning a response or action proposal. The system should label what is verified, inferred, unknown or still ambiguous.</p>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>A critical missing field should trigger a clarification question—not a confident guess. This framework is not a connected VOXFLOW service.</p>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-purple">RESEARCH THREAD</span>
                <h3>MIMO · Multi-intent, multi-output</h3>
                <p>One utterance may contain more than one request. MIMO explores decomposing a compound instruction into separate typed proposals, preserving dependencies, constraints, evidence and risk for each. A person should be able to inspect and correct each proposal independently.</p>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>Multi-intent precision and safe composition still need explicit evaluation; this is not a shipped runtime.</p>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-purple">INTERACTION RESEARCH</span>
                <h3>Oro · The spoken word as an interface</h3>
                <p>Oro investigates how people express work naturally and how a system can show what it understood. The important interface is not just a microphone: it is a visible interpretation that the person can correct, shape into a workflow, and approve before execution. This supports the wider Companion & Action framing: a companion interface for expressing intent, paired with an action layer that remains visible and governed.</p>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>Live capture and voice-to-canvas interaction are not currently connected in Ase VOXFLOW.</p>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-orange">EDGE ARCHITECTURE DIRECTION</span>
                <h3>OMI Edge Ear</h3>
                <p>A proposed edge-to-action path: BLE/Wi-Fi input → PAL Mobile Gateway → Sahara speech processing for English/Pidgin/Yorùbá code-switching → Meaning-to-Action Kernel 2.1 → Composer’s Voice Twin. The aim is to connect ambient or mobile voice input to an inspectable action proposal.</p>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>This is an architecture direction, not a verified hardware build. Device capture, transport, gateway reliability, latency and offline behaviour still require proof.</p>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-green">ARCHITECTURE FOUNDATION</span>
                <h3>LOG_ON Agent OS</h3>
                <p>The wider accountable-agent architecture: an execution kernel, runtime and tool boundaries, with governance, security and orchestration above them. The lifecycle runs through identity, memory, policy, planning, permission, action, validation, approval, execution, audit and evaluation.</p>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>The operating principle is “Can do ≠ may do.” The architecture informs VOXFLOW’s control model; it does not mean every module is deployed here.</p>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-cyan">RELATED RESEARCH OUTPUT</span>
                <h3>Prompt Protocol Atlas</h3>
                <p>A related research and writing output in the LOG_ON trail. It belongs alongside this work because reliable action systems need explicit context, protocol and constraints—not merely fluent natural-language output.</p>
                <p style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>DOI: 10.1145/3773292. This is a research reference, not a VOXFLOW runtime dependency.</p>
                <a className="text-link" href="https://doi.org/10.1145/3773292" target="_blank" rel="noreferrer">Open DOI record <ArrowRight size={14} /></a>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-cyan">APPLIED PRODUCT EXPERIMENTS</span>
                <h3>MemoraBridge · GigPilot · GetUrgent2K</h3>
                <p>Adjacent product work explores cross-assistant memory and retrieval through MemoraBridge; task and marketplace coordination through GigPilot, including a six-agent workforce concept; and urgent service workflows through GetUrgent2K. These are separate product experiments and integration lessons, not VOXFLOW runtime dependencies.</p>
              </article>

              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="tag tag-green">CURRENT VOXFLOW DEMO</span>
                <h3>Ase VOXFLOW</h3>
                <p>The executable proof today is narrower: structured vendor intake, a workflow that pauses for a distinct demo approver, and an inspectable decision record. The voice-to-action research is the direction; this is the current workflow and governance slice that can be exercised.</p>
              </article>
            </div>

            <div style={{ marginTop: 48 }}>
              <p className="eyebrow"><span className="eyebrow-dot" /> Research-to-product path</p>
              <h2 className="h2">Keep every transformation inspectable.</h2>
              <div className="solutions-grid" style={{ marginTop: 26 }}>
                <article className="solution-card"><div className="solution-card-meta"><span>01 / SIGNAL</span></div><h3>Capture</h3><p>Preserve the original signal and its source context. Device, consent, retention and transport assumptions must be explicit.</p></article>
                <article className="solution-card"><div className="solution-card-meta"><span>02 / SPEECH</span></div><h3>Transcribe</h3><p>Produce transcript candidates and language/code-switch metadata. A transcript is evidence of the utterance, not proof of intent.</p></article>
                <article className="solution-card"><div className="solution-card-meta"><span>03 / MEANING</span></div><h3>Interpret</h3><p>Resolve entities, constraints, dependencies and ambiguity. Preserve the difference between verified facts, inference and unknowns.</p></article>
                <article className="solution-card"><div className="solution-card-meta"><span>04 / PROPOSAL</span></div><h3>Compose</h3><p>Create typed, reviewable action proposals. Compound requests remain separate proposals with their own evidence and risk.</p></article>
                <article className="solution-card"><div className="solution-card-meta"><span>05 / AUTHORITY</span></div><h3>Authorize</h3><p>VOXFLOW resolves identity and tenant scope, re-checks policy, asks for clarification where needed, and obtains its own distinct approval.</p></article>
                <article className="solution-card"><div className="solution-card-meta"><span>06 / EXECUTION</span></div><h3>Verify</h3><p>Execute only approved, allow-listed actions; capture result evidence, audit events and failure states. No proposal should silently become an action.</p></article>
              </div>
            </div>
          </div>
        </section>
        <section className="section section-ink">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Built close to the work</p>
                <h2 className="h2">African context.<br />Global engineering.</h2>
              </div>
              <p className="lede">Product decisions begin with the environments where teams operate—across languages, infrastructure realities and fast-changing markets.</p>
            </div>
            <div className="location-grid">
              {[
                ['Port Harcourt', 'Operations and energy context'],
                ['Lagos', 'Product and commercial systems'],
                ['Nairobi', 'East African market intelligence'],
                ['Johannesburg', 'Enterprise and regional scale'],
              ].map(([city, focus], index) => (
                <article key={city}><MapPin size={19} /><span>{String(index + 1).padStart(2, '0')}</span><h3>{city}</h3><p>{focus}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-amber closing-section">
          <div className="container">
            <p className="eyebrow"><span className="eyebrow-dot" /> Next</p>
            <h2 className="h2">See the loop, then the gap.</h2>
            <p className="lede">Start at vendor onboarding. Decide in the inbox. The rest of the site is the map of what that loop sits inside.</p>
            <div className="hero-actions">
              <Link className="btn btn-dark" href="/app/vendor-onboarding">Start the loop <ArrowRight size={15} /></Link>
              <Link className="btn btn-light" href="/platform">Read the platform boundaries</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
