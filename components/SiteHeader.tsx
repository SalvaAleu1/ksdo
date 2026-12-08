'use client';
import Link from 'next/link';
import { useState } from 'react';
import { nav, org } from '@/lib/site';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="wrap topinner">
          <span>Knowledge is Freedom.</span>
          <span>
            Juba, South Sudan · <a href={`mailto:${org.email}`}>{org.email}</a> · {org.phones[0]}
          </span>
        </div>
      </div>
      <header className="wrap nav">
        <Link href="/" className="brand" aria-label="KSDO home">
          <img className="brand-logo" src={org.logo} alt="KSDO official logo" />
          <span>
            KNOWLEDGE SPEAR
            <br />
            <small>DEVELOPMENT ORGANIZATION</small>
          </span>
        </Link>
        <nav className="links" aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Link className="btn btn-yellow donate-nav" href="/donate">
            Donate
          </Link>
          <button
            className="menu-button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            {open ? '✕' : '☰'} <span>Menu</span>
          </button>
        </div>
      </header>
      {open && (
        <nav className="mobile-menu wrap" aria-label="Mobile navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
              <span>→</span>
            </Link>
          ))}
          <Link href="/donate" onClick={() => setOpen(false)}>
            Donate
            <span>→</span>
          </Link>
        </nav>
      )}
    </>
  );
}

