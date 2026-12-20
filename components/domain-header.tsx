'use client'

import { useState } from 'react'
import { ArrowRight, Atom, Menu, X } from 'lucide-react'

export function DomainHeader({ mailto }: { mailto: string }) {
  const [open, setOpen] = useState(false)
  const links = [
    ['Opportunity', '#opportunity'],
    ['Industries', '#industries'],
    ['About the domain', '#about'],
    ['FAQ', '#faq'],
  ]

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="MolecularOS home">
        <span className="brand-mark"><Atom aria-hidden="true" /></span>
        <span>Molecular<span className="brand-light">OS</span></span>
      </a>
      <nav className={`desktop-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="header-cta" href={mailto}>Inquire <ArrowRight aria-hidden="true" /></a>
      </nav>
      <button className="mobile-menu" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
    </header>
  )
}
