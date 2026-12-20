'use client'

import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Atom,
  Binary,
  Boxes,
  Dna,
  FlaskConical,
  Mail,
  Menu,
  Orbit,
  Sparkles,
  X,
} from 'lucide-react'

const email = 'abdelali.domains@gmail.com'
const subject = 'MolecularOS.com Acquisition Inquiry'
const body = `Hello,\n\nI am interested in acquiring MolecularOS.com.\n\nPlease provide further information about availability and acquisition terms.\n\nBest regards,`
const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

const useCases = [
  {
    number: '01',
    title: 'Molecular AI',
    description: 'For AI-powered molecular analysis, prediction, and discovery platforms.',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Biotechnology',
    description: 'A digital identity for biotech companies building what comes next.',
    icon: Dna,
  },
  {
    number: '03',
    title: 'Computational Biology',
    description: 'For computational tools exploring biological systems and molecular research.',
    icon: Binary,
  },
  {
    number: '04',
    title: 'Drug Discovery Technology',
    description: 'A memorable name for software supporting modern discovery workflows.',
    icon: FlaskConical,
  },
  {
    number: '05',
    title: 'Scientific Computing',
    description: 'For advanced modeling, simulation, and scientific data platforms.',
    icon: Orbit,
  },
  {
    number: '06',
    title: 'Life Sciences SaaS',
    description: 'A platform-ready identity for software serving life science teams.',
    icon: Boxes,
  },
]

const advantages = [
  {
    title: 'Distinctive identity',
    text: 'A memorable, professional name for a next-generation scientific technology brand.',
  },
  {
    title: 'Technology-oriented',
    text: '“Molecular” meets “OS”—a name that suggests an ambitious platform for innovation.',
  },
  {
    title: 'Broad industry relevance',
    text: 'Naturally connected to biotechnology, computational chemistry, life sciences, and AI research.',
  },
  {
    title: 'Premium .COM',
    text: 'A globally recognized extension for companies building for an international audience.',
  },
  {
    title: 'Brand flexibility',
    text: 'Well suited to startups, SaaS platforms, scientific software companies, and technology ventures.',
  },
]

const faqs = [
  {
    question: 'What is MolecularOS.com?',
    answer:
      'MolecularOS.com is a premium .COM domain name offered for acquisition, with potential applications in molecular science, biotechnology, computational biology, and scientific technology branding.',
  },
  {
    question: 'Who could use MolecularOS.com?',
    answer:
      'Biotechnology startups, molecular AI companies, computational biology businesses, scientific software developers, and life sciences technology organizations could consider the domain for a brand.',
  },
  {
    question: 'Is MolecularOS.com suitable for an AI startup?',
    answer:
      'The name could suit a startup developing AI-powered molecular research, scientific computing, or computational discovery technologies.',
  },
  {
    question: 'Is MolecularOS.com available for purchase?',
    answer:
      'The domain is offered for sale. Contact the owner to confirm current availability and discuss acquisition terms.',
  },
  {
    question: 'How can I acquire MolecularOS.com?',
    answer: `Contact the domain owner directly at ${email} to discuss an acquisition.`,
  },
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span className="section-label__line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}

function AcquisitionLink({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <a className={className} href={mailto}>
      {children}
    </a>
  )
}

function Header() {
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
        <AcquisitionLink className="header-cta">Inquire <ArrowRight aria-hidden="true" /></AcquisitionLink>
      </nav>
      <button className="mobile-menu" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content">
        <div className="status-pill"><span className="status-dot" /> Premium domain for sale</div>
        <h1 id="hero-title">Molecular<span className="hero-title-light">OS</span><span className="hero-dot">.</span><span className="hero-com">com</span></h1>
        <p className="hero-kicker">The operating system for molecular innovation.</p>
        <p className="hero-description">A distinctive digital identity for the next generation of molecular science, biotechnology, and computational discovery.</p>
        <div className="hero-actions">
          <AcquisitionLink className="button button--primary">Acquire this domain <ArrowRight aria-hidden="true" /></AcquisitionLink>
          <AcquisitionLink className="button button--quiet">Make an offer <span className="button-arrow">↗</span></AcquisitionLink>
        </div>
        <div className="hero-note"><span className="note-rule" /> Available for acquisition, subject to owner confirmation</div>
      </div>
      <div className="hero-caption"><span>MOLECULAR SCIENCE / DIGITAL IDENTITY</span><span>01 — 04</span></div>
      <a className="scroll-cue" href="#opportunity" aria-label="Scroll to domain opportunity"><ArrowDown aria-hidden="true" /></a>
    </section>
  )
}

function Opportunity() {
  return (
    <section className="section opportunity" id="opportunity">
      <div className="section-heading">
        <SectionLabel>A domain with room to become</SectionLabel>
        <h2>Why <span>MolecularOS.com?</span></h2>
        <p>Built from two powerful ideas: the molecular world, and the systems that help us understand it.</p>
      </div>
      <div className="advantage-list">
        {advantages.map((item, index) => (
          <article className="advantage-row" key={item.title}>
            <span className="advantage-index">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <ArrowRight className="advantage-arrow" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="section industries" id="industries">
      <div className="industries-top">
        <div>
          <SectionLabel>Possible directions</SectionLabel>
          <h2>One name.<br /><span>Many frontiers.</span></h2>
        </div>
        <p className="industries-intro">From molecular AI to scientific software, MolecularOS.com could anchor a brand across the evolving life sciences landscape.</p>
      </div>
      <div className="use-case-grid">
        {useCases.map(({ number, title, description, icon: Icon }) => (
          <article className="use-case" key={title}>
            <div className="use-case-top"><span>{number}</span><Icon aria-hidden="true" /></div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <p className="disclaimer">Illustrative branding applications only. MolecularOS is a domain name for sale, not an existing product or company.</p>
    </section>
  )
}

function BuyerSection() {
  return (
    <section className="buyer-section" id="about">
      <div className="buyer-copy">
        <SectionLabel>For the people building what’s next</SectionLabel>
        <h2>Building a new brand in <span>molecular technology?</span></h2>
        <p>Your next scientific technology venture deserves a memorable digital identity. MolecularOS.com offers an opportunity to establish a distinctive brand in the evolving world of molecular science and computational innovation.</p>
        <AcquisitionLink className="text-link">Explore the acquisition opportunity <ArrowRight aria-hidden="true" /></AcquisitionLink>
      </div>
      <div className="buyer-aside">
        <div className="buyer-aside-mark"><Dna aria-hidden="true" /></div>
        <p>For founders, research teams, and technology leaders shaping the future of science.</p>
        <div className="buyer-tags"><span>Biotech</span><span>DeepTech</span><span>Scientific AI</span><span>Life Sciences</span></div>
      </div>
    </section>
  )
}

function ValueSection() {
  return (
    <section className="section value-section">
      <div className="value-graphic" aria-hidden="true"><div className="value-orbit orbit-one" /><div className="value-orbit orbit-two" /><div className="value-core"><Atom /></div><span className="orbit-node node-one" /><span className="orbit-node node-two" /><span className="orbit-node node-three" /></div>
      <div className="value-copy">
        <SectionLabel>Brand potential</SectionLabel>
        <h2>A name designed for the <span>next era of science.</span></h2>
        <p>MolecularOS.com brings scientific relevance and technological ambition together in a short, recognizable identity. Its .COM extension gives a future-facing brand a familiar foundation for global positioning.</p>
        <p>Whether the vision is molecular modeling, computational chemistry, or AI-powered research software, the name leaves space for a company to define what it becomes.</p>
        <p className="value-caveat">Potential use cases are illustrative and do not imply existing products, affiliations, traffic, or revenue.</p>
      </div>
    </section>
  )
}

function Acquisition() {
  return (
    <section className="acquisition" id="contact">
      <div className="acquisition-grid" aria-hidden="true" />
      <div className="acquisition-content">
        <SectionLabel>Domain acquisition inquiries</SectionLabel>
        <h2>Own <span>MolecularOS.com</span></h2>
        <p>Looking for a distinctive domain for your next biotechnology, molecular science, or scientific AI venture? Start a conversation with the owner.</p>
        <div className="acquisition-actions">
          <AcquisitionLink className="button button--primary">Acquire this domain <ArrowRight aria-hidden="true" /></AcquisitionLink>
          <AcquisitionLink className="button button--outline">Make an offer</AcquisitionLink>
          <AcquisitionLink className="button button--outline">Contact the owner</AcquisitionLink>
        </div>
        <p className="acquisition-availability">Availability and acquisition terms are confirmed by the domain owner. No asking price is listed.</p>
      </div>
      <div className="acquisition-orbit" aria-hidden="true"><span /><span /><span /><span /><span /></div>
    </section>
  )
}

function FAQ() {
  return (
    <section className="section faq-section" id="faq">
      <div className="faq-heading"><SectionLabel>Clear answers</SectionLabel><h2>Frequently asked <span>questions.</span></h2><p>Considering MolecularOS.com for your next scientific technology brand?</p></div>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <details className="faq-item" key={faq.question} open={index === 0}>
            <summary><span>{faq.question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand" href="#top"><span className="brand-mark"><Atom aria-hidden="true" /></span><span>Molecular<span className="brand-light">OS</span></span></a>
      <p>Premium domain for sale. Not an existing product or operating system.</p>
      <a className="footer-email" href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}><Mail aria-hidden="true" /> {email}</a>
      <span className="footer-copyright">© {new Date().getFullYear()} MolecularOS.com</span>
    </footer>
  )
}

export function DomainLanding() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://molecularos.com/#website',
        url: 'https://molecularos.com/',
        name: 'MolecularOS.com',
        description: 'Premium .COM domain offered for acquisition, with potential applications in molecular science and biotechnology.',
        inLanguage: 'en',
      },
      {
        '@type': 'WebPage',
        '@id': 'https://molecularos.com/#webpage',
        url: 'https://molecularos.com/',
        name: 'MolecularOS.com — Domain Name Offered for Acquisition',
        description: 'A .COM domain name offered for acquisition. Potential branding applications include molecular science, biotechnology, computational biology, and scientific software.',
        isPartOf: { '@id': 'https://molecularos.com/#website' },
        mainEntity: {
          '@type': 'Thing',
          '@id': 'https://molecularos.com/#domain-asset',
          name: 'MolecularOS.com',
          description: 'A .COM domain name offered for acquisition. It is not an existing company, product, or operating system.',
          url: 'https://molecularos.com/',
          potentialAction: {
            '@type': 'CommunicateAction',
            name: 'Ask about domain availability and acquisition terms',
            target: 'mailto:abdelali.domains@gmail.com?subject=MolecularOS.com%20Acquisition%20Inquiry',
          },
        },
        about: ['Molecular science', 'Biotechnology', 'Computational biology', 'Molecular AI', 'Scientific software'],
        inLanguage: 'en',
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <Hero />
      <Opportunity />
      <Industries />
      <BuyerSection />
      <ValueSection />
      <Acquisition />
      <FAQ />
      <Footer />
    </main>
  )
}
