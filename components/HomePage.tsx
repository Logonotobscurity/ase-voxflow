'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Boxes,
  Check,
  ChevronRight,
  CirclePlay,
  GitBranch,
  Landmark,
  AudioLines,
  PackageCheck,
  Pause,
  Play,
  ScanText,
  ShieldCheck,
  Store,
  Truck,
  Users,
  Workflow,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ChatWidget } from './ChatWidget';
import { VideoPreview } from './VideoPreview';
import { AseSystemDiagram } from './AseSystemDiagram';
import { LandingSyncDemo } from './LandingSyncDemo';
import { WaitlistForm } from './WaitlistForm';

const Fade = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.18, delay }}
  >
    {children}
  </motion.div>
);

const spectrum = [20, 44, 70, 34, 92, 58, 108, 46, 122, 75, 55, 95, 42, 112, 70, 32, 83, 49, 103, 64, 28, 72, 39];

const useCases = {
  vendors: {
    label: 'Vendor operations',
    title: 'Move from supplier request to approved purchase order.',
    copy: 'The current demo models vendor lookup, risk, approval and purchase-order stages without calling external vendor or ERP systems.',
    icon: Store,
    stat: 'DEMO',
    statLabel: 'illustrative vendor journey',
    steps: ['Capture request', 'Verify supplier', 'Route approval', 'Monitor delivery'],
    href: '/app/vendors',
  },
  finance: {
    label: 'Finance controls',
    title: 'Make approvals faster without making controls weaker.',
    copy: 'The P0 policy layer demonstrates role checks, separation of duties and explicit approval records with correlated events.',
    icon: Landmark,
    stat: 'POLICY',
    statLabel: 'explicit approval controls',
    steps: ['Read invoice', 'Match policy', 'Escalate exception', 'Post decision'],
    href: '/solutions',
  },
  field: {
    label: 'Field operations',
    title: 'Model work that may lose the network.',
    copy: 'This interface previews the intended offline field journey; local queues and synchronization transports are not yet integrated.',
    icon: Truck,
    stat: 'TARGET',
    statLabel: 'offline queue pattern, not integrated',
    steps: ['Receive job', 'Work offline', 'Capture evidence', 'Sync outcome'],
    href: '/solutions',
  },
  service: {
    label: 'Customer service',
    title: 'Preview the route from conversation to proposed action.',
    copy: 'This interface previews multilingual service commands; speech recognition, retrieval and customer-channel adapters are not yet integrated.',
    icon: Users,
    stat: 'PREVIEW',
    statLabel: 'language UI targets, provider unverified',
    steps: ['Listen', 'Understand intent', 'Resolve or route', 'Confirm action'],
    href: '/app/voice',
  },
} as const;

type UseCaseKey = keyof typeof useCases;

export function HomePage() {
  const [activeCase, setActiveCase] = useState<UseCaseKey>('vendors');
  const current = useCases[activeCase];
  const CurrentIcon = current.icon;

  return (
    <>
      <Header />
      <main>
        <section className="hero hero-product-story">
          <div className="container hero-grid">
            <div className="hero-copy">
              <motion.div className="hero-kicker" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
                <span>Interactive preview</span> Ase · VOXFLOW <ChevronRight size={13} />
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
                Building toward voice-to-action in the languages your team already uses.
              </motion.h1>
              <p>
                Ase is being developed to turn intent expressed in English, Pidgin, Yorùbá, Hausa, Igbo, Kiswahili and other languages into editable workflow proposals. The current exercisable path begins with a structured vendor request, pauses for a distinct approver, and records the decision. Live speech capture and validated multilingual speech or intent recognition are not connected yet.
              </p>
              <div className="hero-actions">
                <Link href="/app/vendor-onboarding" className="btn btn-dark">Start with a vendor request <ArrowRight size={16} /></Link>
                <a href="#live-workflow" className="btn btn-light"><CirclePlay size={16} /> Try the demo</a>
              </div>
              <div className="hero-note" aria-label="Product preview boundaries">
                <span><i /> Shared canonical graph</span>
                <span><i /> Explicit approval gates</span>
                <span><i /> Scripted, side-effect-free preview</span>
              </div>
            </div>

            <motion.div id="live-workflow" className="hero-visual hero-sync-visual" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.18, delay: 0.04 }}>
              <LandingSyncDemo />
            </motion.div>
          </div>
        </section>


        <div className="flow-marquee" aria-hidden="true">
          <div className="flow-track">
            <span>Speak intent</span><span>→</span><span>Draft flow</span><span>→</span><span>Approver decides</span><span>→</span><span>Record and share</span><span>→</span>
            <span>Speak intent</span><span>→</span><span>Draft flow</span><span>→</span><span>Approver decides</span><span>→</span><span>Record and share</span><span>→</span>
          </div>
        </div>
        <section className="proof-strip" aria-label="Product capability summary">
          <div className="container proof-inner">
            <p>One operating layer for teams building across African markets.</p>
            <div className="logo-row">
              {['VOICE', 'WORKFLOWS', 'VENDORS', 'AGENTS', 'CONTROLS'].map((label, index) => (
                <span className="fake-logo" key={label}><i>{String(index + 1).padStart(2, '0')}</i>{label}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-paper">
          <div className="container">
            <Fade className="section-head">
              <div><p className="eyebrow"><span className="eyebrow-dot" /> The operating fabric</p><h2 className="h2">One canonical graph.<br />Every modelled handoff in view.</h2></div>
              <p className="lede">The current VOXFLOW demo keeps workflow structure, policy stops and execution evidence on one inspectable contract.</p>
            </Fade>
            <div className="system-story-grid">
              <Fade className="system-diagram-wrap"><AseSystemDiagram /></Fade>
              <div className="system-principles">
                {[
                  ['01', 'Capture the process', 'Start with an illustrative voice request, an event-shaped trigger or a curated demo blueprint.', AudioLines],
                  ['02', 'Make decisions inspectable', 'Conditions, approval gates and proposed tool or agent steps remain visible; each save versions the workflow.', GitBranch],
                  ['03', 'Run with control', 'Validate and run deterministic demo handlers, then stop explicitly when human approval is required.', ShieldCheck],
                ].map(([n, title, copy, Icon], index) => (
                  <Fade delay={index * 0.04} key={title as string}>
                    <article className="principle-row">
                      <span className="principle-number">{n as string}</span>
                      <span className="principle-icon"><Icon size={19} /></span>
                      <div><h3>{title as string}</h3><p>{copy as string}</p></div>
                    </article>
                  </Fade>
                ))}
                <Link href="/platform" className="text-link">Explore the complete platform <ArrowRight size={15} /></Link>
              </div>
            </div>
            <Fade><div className="stats-ribbon"><div className="stat"><strong>1</strong><span>canonical workflow graph</span></div><div className="stat"><strong>5</strong><span>bounded agent limits</span></div><div className="stat"><strong>35</strong><span>passing automated tests</span></div><div className="stat"><strong>0</strong><span>external demo side effects</span></div></div></Fade>
          </div>
        </section>

        <section className="section section-ink">
          <div className="container">
            <Fade className="section-head">
              <div><p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Start with an outcome</p><h2 className="h2">Choose the work.<br />Ase maps the route.</h2></div>
              <p className="lede">Explore a complete journey instead of a disconnected list of features.</p>
            </Fade>
            <div className="outcome-tabs" role="tablist" aria-label="Solution journeys">
              {(Object.entries(useCases) as [UseCaseKey, typeof useCases[UseCaseKey]][]).map(([key, item]) => (
                <button key={key} role="tab" aria-selected={activeCase === key} className={`outcome-tab ${activeCase === key ? 'active' : ''}`} onClick={() => setActiveCase(key)}>
                  <item.icon size={18} /> {item.label}
                </button>
              ))}
            </div>
            <div className="outcome-panel" role="tabpanel">
              <div className="outcome-copy">
                <span className="outcome-icon"><CurrentIcon size={25} /></span>
                <h3>{current.title}</h3>
                <p>{current.copy}</p>
                <Link href={current.href} className="btn btn-amber">Explore this solution <ArrowRight size={15} /></Link>
              </div>
              <div className="outcome-route" aria-label={`${current.label} workflow stages`}>
                {current.steps.map((step, index) => (
                  <div className="route-step" key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong>{index < current.steps.length - 1 && <i aria-hidden="true" />}</div>
                ))}
              </div>
              <div className="outcome-stat"><strong>{current.stat}</strong><span>{current.statLabel}</span></div>
            </div>
          </div>
        </section>

        <section className="section section-paper voice-section" id="voice">
          <div className="container voice-grid">
            <Fade>
              <p className="eyebrow"><span className="eyebrow-dot" /> Voice-first by design</p>
              <h2 className="h2">Model natural commands.<br />Review precise proposals.</h2>
              <p className="lede">This is a visual concept for the intended multilingual interaction, not a live voice demo. Speech capture, transcription providers, language-specific intent recognition, accent performance and offline transport are not connected or verified.</p>
              <div className="language-list" aria-label="Target language previews">{['English', 'Kiswahili', 'Yorùbá', 'Hausa', 'Amharic', 'isiZulu', 'French', 'Portuguese'].map((x) => <span className="lang" key={x}>{x}</span>)}</div>
              <Link className="text-link" href="/app/voice">Open Voice Studio <ArrowRight size={15} /></Link>
            </Fade>
            <Fade delay={0.05}>
              <div className="voice-console">
                <div className="console-top"><span className="status-line"><i className="live-dot" /> Scripted sample · English (Nigeria)</span><span className="tag tag-amber">DEMO</span></div>
                <div className="spectrum">{spectrum.map((h, i) => <span key={i} style={{ '--h': `${h}px`, '--i': i } as React.CSSProperties} />)}</div>
                <div className="transcript"><span className="transcript-label">Example transcript</span><p>“Find preferred packaging suppliers in Port Harcourt, check risk, then route a ₦2.5 million approval.”<i className="cursor" /></p></div>
                <div className="console-actions"><button className="mic-orb" aria-label="Audio replay is not connected" disabled><AudioLines size={23} /></button></div>
                <div className="voice-capabilities"><div className="mini-cap"><strong>Accent target</strong><span>Provider performance is not yet verified.</span></div><div className="mini-cap"><strong>Offline target</strong><span>Queue transport is not yet integrated.</span></div><div className="mini-cap"><strong>Action-bound</strong><span>Server commands remain governed proposals.</span></div></div>
              </div>
            </Fade>
          </div>
        </section>

        <section className="section section-cream" id="canvas">
          <div className="container">
            <Fade className="section-head">
              <div><p className="eyebrow"><span className="eyebrow-dot" /> Visual Canvas</p><h2 className="h2">Flow is the interface.</h2></div>
              <p className="lede">Business teams can understand it. Technical teams can extend it. Everyone can see what happens next.</p>
            </Fade>
            <Fade><WorkflowPreview /></Fade>
            <div className="workflow-cta"><Link className="btn btn-dark" href="/app/canvas">Open the canvas <ArrowRight size={15} /></Link></div>
          </div>
        </section>

        <section className="section section-paper">
          <div className="container market-split">
            <Fade>
              <p className="eyebrow"><span className="eyebrow-dot" /> Marketplace</p>
              <h2 className="h2">Do not start from zero.</h2>
              <p className="lede">Open a curated agent concept, connector target or demo blueprint, then adapt the graph to your controls and market.</p>
              <Link className="btn btn-dark" href="/marketplace">Browse the marketplace <ArrowRight size={15} /></Link>
            </Fade>
            <div className="market-card-grid">
              {[
                ['Agents', 'Service and operations intelligence', Bot, 'Concepts'],
                ['Blueprints', 'Reusable, governed process flows', Workflow, 'Demo flows'],
                ['Connectors', 'Enterprise and local systems', Boxes, 'Targets'],
                ['Vendor Ops', 'Sourcing, risk and purchasing', PackageCheck, 'Preview'],
              ].map(([title, text, Icon, count], index) => (
                <Fade delay={index * 0.04} key={title as string}>
                  <Link href="/marketplace" className="market-card">
                    <div className="market-card-top"><span className="market-card-icon"><Icon size={18} /></span><ArrowRight size={16} /></div>
                    <h3>{title as string}</h3><p>{text as string}</p><span className="tag tag-amber">{count as string}</span>
                  </Link>
                </Fade>
              ))}
            </div>
          </div>
        </section>


        <section className="section section-amber">
          <div className="container">
            <p className="eyebrow"><span className="eyebrow-dot" /> Early access</p>
            <h2 className="h2">See the loop before it is durable.</h2>
            <p className="lede">Join the waitlist for a guided walkthrough, or tell us you want to partner. We will follow up with the current boundary and the next slice.</p>
            <div style={{ marginTop: 24 }}><WaitlistForm intent="waitlist" /></div>
            <div style={{ marginTop: 12 }}><WaitlistForm intent="partner" /></div>
          </div>
        </section>
        <section className="section section-ink closing-section">
          <div className="container">
            <Fade>
              <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> A clearer next step</p>
              <h2 className="h2">Take one process.<br />Make it work end to end.</h2>
              <p className="lede">Build the first draft now, or explore the platform architecture with your team.</p>
              <div className="hero-actions"><Link className="btn btn-amber" href="/app/canvas">Start building <ArrowRight size={15} /></Link><Link className="btn btn-outline-light" href="/company">Talk to a solutions expert</Link></div>
            </Fade>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
      <VideoPreview />
    </>
  );
}

const previewNodeDetails = {
  start: { label: 'Start trigger', field: 'Input', value: 'Voice or form' },
  voice: { label: 'Voice command', field: 'Locale', value: 'English · Nigeria' },
  condition: { label: 'Risk gateway', field: 'Risk threshold', value: 'Less than 40' },
  vendor: { label: 'Vendor lookup', field: 'Location', value: 'Port Harcourt, NG' },
  approval: { label: 'Create approval', field: 'Policy', value: 'Finance approval stop' },
} as const;

type PreviewNodeKey = keyof typeof previewNodeDetails;
type PreviewRunState = 'idle' | 'running' | 'paused' | 'approval' | 'success';

function WorkflowPreview() {
  const [selectedNode, setSelectedNode] = useState<PreviewNodeKey>('vendor');
  const [zoom, setZoom] = useState(1);
  const [runState, setRunState] = useState<PreviewRunState>('idle');
  const [runStep, setRunStep] = useState(0);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    if (runState !== 'running') return;
    const timer = window.setTimeout(() => {
      if (runStep >= 3) {
        setRunStep(4);
        setRunState('approval');
      } else {
        setRunStep((step) => step + 1);
      }
    }, 720);
    return () => window.clearTimeout(timer);
  }, [runState, runStep]);

  useEffect(() => {
    if (saveState === 'saving') {
      const complete = window.setTimeout(() => setSaveState('saved'), 360);
      return () => window.clearTimeout(complete);
    }
    if (saveState === 'saved') {
      const clear = window.setTimeout(() => setSaveState('idle'), 1500);
      return () => window.clearTimeout(clear);
    }
  }, [saveState]);

  const details = previewNodeDetails[selectedNode];
  const runLabel = runState === 'running' ? 'Pause run' : runState === 'paused' ? 'Resume run' : runState === 'approval' ? 'Complete approval' : 'Run workflow';
  const statusCopy = runState === 'idle'
    ? 'Ready to run this side-effect-free preview.'
    : runState === 'running'
      ? `Running step ${runStep + 1} of 5…`
      : runState === 'paused'
        ? `Paused at step ${runStep + 1} of 5.`
        : runState === 'approval'
          ? 'Approval gate reached. A human decision is required.'
          : 'Approval recorded. Preview run completed.';

  const handleRun = () => {
    if (runState === 'running') return setRunState('paused');
    if (runState === 'paused') return setRunState('running');
    if (runState === 'approval') return setRunState('success');
    setRunStep(0);
    setRunState('running');
  };

  const nodeClass = (key: PreviewNodeKey, index: number) => [
    'demo-node',
    key === 'voice' ? 'voice' : '',
    key === 'vendor' ? 'vendor' : '',
    key === 'approval' ? 'end' : '',
    selectedNode === key ? 'is-selected' : '',
    runStep === index && runState !== 'idle' && runState !== 'success' ? 'is-run-active' : '',
    (runStep > index || runState === 'success') && runState !== 'idle' ? 'is-run-complete' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className="workflow-shell">
      <aside className="workflow-sidebar">
        <p className="panel-label">Node palette</p>
        {(Object.entries(previewNodeDetails) as [PreviewNodeKey, typeof previewNodeDetails[PreviewNodeKey]][]).map(([key, item]) => (
          <button type="button" className={`node-chip ${key} ${selectedNode === key ? 'is-selected' : ''}`} key={key} onClick={() => setSelectedNode(key)} aria-pressed={selectedNode === key}>
            <i /> {item.label}
          </button>
        ))}
      </aside>
      <div className="workflow-canvas">
        <div className="canvas-toolbar" role="group" aria-label="Canvas preview controls">
          <button type="button" className="canvas-tool" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(1.15, Number((value + 0.15).toFixed(2))))} disabled={zoom >= 1.15}><ZoomIn size={14} /></button>
          <button type="button" className="canvas-tool" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(0.7, Number((value - 0.15).toFixed(2))))} disabled={zoom <= 0.7}><ZoomOut size={14} /></button>
          <span className="canvas-zoom" aria-live="polite">{Math.round(zoom * 100)}%</span>
          <button type="button" className={`canvas-tool run ${runState === 'running' ? 'is-running' : ''}`} aria-label={runLabel} onClick={handleRun}>{runState === 'running' ? <Pause size={14} /> : runState === 'approval' || runState === 'success' ? <Check size={14} /> : <Play size={14} />}</button>
        </div>
        <div className="workflow-canvas-inner" style={{ transform: `scale(${zoom})` }}>
          <svg className="edge-svg" viewBox="0 0 800 590" preserveAspectRatio="none" aria-hidden="true">
            <path className={`edge-path ${runStep >= 0 && runState !== 'idle' ? 'active' : ''}`} d="M115,176 C200,176 205,120 295,120" />
            <path className={`edge-path ${runStep >= 1 && runState !== 'idle' ? 'active' : ''}`} d="M425,120 C500,120 480,260 570,260" />
            <path className={`edge-path ${runStep >= 2 && runState !== 'idle' ? 'active' : ''}`} d="M635,290 C635,380 530,390 530,470" />
            <path className={`edge-path ${runStep >= 2 && runState !== 'idle' ? 'active' : ''}`} d="M425,120 C445,120 380,300 310,335" />
            <path className={`edge-path ${runStep >= 3 && runState !== 'idle' ? 'active' : ''}`} d="M310,365 C310,450 395,470 460,470" />
          </svg>
          <button type="button" className={nodeClass('start', 0)} style={{ left: '6%', top: '25%' }} onClick={() => setSelectedNode('start')}><span className="node-ico"><CirclePlay size={13} /></span><strong>New request</strong><span>Voice or form</span></button>
          <button type="button" className={nodeClass('voice', 1)} style={{ left: '35%', top: '14%' }} onClick={() => setSelectedNode('voice')}><span className="node-ico"><ScanText size={13} /></span><strong>Understand intent</strong><span>Scripted text · Nigeria</span></button>
          <button type="button" className={nodeClass('vendor', 2)} style={{ right: '7%', top: '41%' }} onClick={() => setSelectedNode('vendor')}><span className="node-ico"><Store size={13} /></span><strong>Vendor lookup</strong><span>Preferred · Rivers</span></button>
          <button type="button" className={nodeClass('condition', 3)} style={{ left: '31%', top: '55%' }} onClick={() => setSelectedNode('condition')}><span className="node-ico"><GitBranch size={13} /></span><strong>Risk gateway</strong><span>Score &lt; 40</span></button>
          <button type="button" className={nodeClass('approval', 4)} style={{ left: '54%', bottom: '10%' }} onClick={() => setSelectedNode('approval')}><span className="node-ico"><Check size={13} /></span><strong>Create approval</strong><span>Finance approval stop</span></button>
          <span className="cursor-person" style={{ left: '50%', top: '32%' }}><em>Ada</em></span>
        </div>
        <div className={`workflow-run-status is-${runState}`} aria-live="polite">
          <span><i style={{ transform: `scaleX(${runState === 'idle' ? 0 : (runStep + 1) / 5})` }} /></span>
          <p>{statusCopy}</p>
          {runState === 'approval' && <button type="button" onClick={handleRun}>Approve demo step</button>}
        </div>
      </div>
      <aside className="workflow-props">
        <p className="panel-label">Properties</p>
        <div className="prop-section"><strong>{details.label}</strong><label className="field-label" htmlFor="preview-primary-field">{details.field}</label><input id="preview-primary-field" className="field" value={details.value} readOnly /></div>
        <div className="prop-section"><strong>Graph contract</strong><label className="field-label" htmlFor="preview-policy-field">Preview boundary</label><input id="preview-policy-field" className="field" value="No external side effects" readOnly /></div>
        <button type="button" className="btn btn-dark workflow-save" onClick={() => setSaveState('saving')} disabled={saveState === 'saving'}>{saveState === 'saving' ? 'Saving…' : saveState === 'saved' ? 'Saved in preview ✓' : 'Save node'}</button>
        <p className="workflow-save-note" aria-live="polite">{saveState === 'saved' ? `${details.label} saved to this browser preview.` : 'Preview state only · open Canvas to persist a real draft.'}</p>
      </aside>
    </div>
  );
}
