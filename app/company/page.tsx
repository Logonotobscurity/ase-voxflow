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
  ['/app/vendor-onboarding', 'Vendor onboarding', 'Structured intake (CAC/TIN etc.) that creates a real approval record.'],
  ['/app/approvals', 'Approver inbox', 'Distinct approver decides; requester sees the durable outcome.'],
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
                <p>Edit nodes, save a unique workflow, run it. It pauses at a human-approval node and returns an approvalId. Open the approver inbox to decide.</p>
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
                <p>Structured form with local identifiers. Submit creates a workflow that pauses for a distinct approver. Session switcher lets you be Ada or the Approver in the browser.</p>
                <Link className="text-link" href="/app/vendor-onboarding">Start onboarding <ArrowRight size={14} /></Link>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <span className="card-icon"><ShieldCheck size={18} /></span>
                <h3>Approver inbox</h3>
                <p>Lists pending approvals with the vendor context. Approve or reject once. The requester reloads the execution to see the durable outcome.</p>
                <Link className="text-link" href="/app/approvals">Open inbox <ArrowRight size={14} /></Link>
              </article>
            </div>
          </div>
        </section>


        <section className="section section-paper" id="research-threads">
          <div className="container">
            <p className="eyebrow"><span className="eyebrow-dot" /> Research threads</p>
            <h2 className="h2">Voice to action is the through-line.</h2>
            <p className="lede">The work that feeds Ase: turning spoken intent in local languages into structured action. These are research and product threads, not shipped integrations.</p>
            <div className="card-grid" style={{ marginTop: 32 }}>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <h3>PAL</h3>
                <p>Pattern and language layer. Mapping how intent is expressed in Pidgin, Yorùbá, Hausa, Igbo and other African languages, then turning that expression into a structured action proposal.</p>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <h3>MIMO</h3>
                <p>Multi-intent, multi-output. One utterance can propose several actions. The system surfaces each proposal for review rather than executing silently.</p>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <h3>Oro</h3>
                <p>The spoken word as the interface. Research on capturing, grounding, and routing voice into a visible workflow graph that a person can edit and approve.</p>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <h3>LOG_ON Agent OS</h3>
                <p>Accountable agent architecture with ownership, goals, and approval gates for external actions. The governance pattern Ase uses for the vendor decision.</p>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <h3>MemoraBridge / GigPilot / GetUrgent2K</h3>
                <p>Adjacent product work on memory, marketplace mechanics, and task flows. Informs how a designed flow can be templated and shared.</p>
              </article>
              <article className="value-card" style={{ minHeight: 'auto' }}>
                <h3>Ase VOXFLOW (this demo)</h3>
                <p>The current proof: a structured vendor request, a distinct approver, a visible record. Voice-to-action is the goal; this loop is what you can exercise today.</p>
              </article>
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
