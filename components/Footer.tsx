'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Brand } from './Brand';

const groups = [
  { title: 'Platform', links: [['Overview', '/platform'], ['Visual Canvas', '/app/canvas'], ['Vendor Onboarding', '/app/vendor-onboarding'], ['Approver Inbox', '/app/approvals'], ['Voice Studio', '/app/voice'], ['Vendor Operations', '/app/vendors']] },
  { title: 'Discover', links: [['Solutions', '/solutions'], ['Marketplace', '/marketplace'], ['Resources', '/resources'], ['Pages', '/pages'], ['Company', '/company']] },
  { title: 'Trust', links: [['Security', '/security'], ['Privacy', '/privacy'], ['Terms', '/terms'], ['System status', '/resources']] },
  { title: 'Start', links: [['Build a workflow', '/app/canvas'], ['Explore agents', '/marketplace'], ['Talk to us', 'mailto:hello@ase.africa'], ['Creator programme', '/company']] },
];

export function Footer() {
  const [open, setOpen] = useState(false);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top" style={{ alignItems: 'center' }}>
          <div className="footer-brand">
            <Brand />
            <p>A governed workflow platform in development, shaped around African operating contexts and explicit human control.</p>
            <a className="footer-contact" href="mailto:hello@ase.africa">hello@ase.africa <ArrowUpRight size={14} /></a>
          </div>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            style={{ justifySelf: 'end' }}
          >
            {open ? 'Hide links' : 'Show links'} <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : undefined, transition: 'transform .2s' }} />
          </button>
        </div>
        {open && (
          <div className="footer-top" style={{ marginTop: 24 }}>
            {groups.map((group) => (
              <div className="footer-group" key={group.title}>
                <h3>{group.title}</h3>
                {group.links.map(([label, href]) =>
                  href.startsWith('mailto:') ? <a href={href} key={label}>{label}</a> : <Link href={href} key={label}>{label}</Link>
                )}
              </div>
            ))}
          </div>
        )}
        <div className="footer-bottom"><span>© 2026 Ase Technologies. All rights reserved.</span><span>Contexts in view: Port Harcourt · Lagos · Nairobi · Johannesburg</span></div>
        <div className="footer-word" aria-hidden="true">ASE / VOXFLOW</div>
      </div>
    </footer>
  );
}
