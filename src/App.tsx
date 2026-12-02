import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import { CASE_STUDIES, CaseStudy, PROCESS_STEPS, TOOLKIT } from './data/projects';
import { ProjectPreview } from './components/ProjectMockups';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';

const EMAIL = 'aloksharma.dev0@gmail.com';
const GITHUB_URL = 'https://github.com/Alok-sharma-001';
const LINKEDIN_URL = 'https://www.linkedin.com/in/alok-sharma-a02761327/';

const HIGHLIGHTS = [
  { figure: '03', label: 'Live Shipped Products', detail: 'Arambh · Posham Pa · Density' },
  { figure: 'Design + Code', label: 'End-to-End Craft', detail: 'Figma flows to React & TypeScript' },
  { figure: '2024 – 28', label: 'B.Tech CSE, Gwalior', detail: 'Vikrant University · Independent since May ’25' },
];

function HeroSpotlight({ onSelect }: { onSelect: (study: CaseStudy) => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = CASE_STUDIES[activeIdx];

  return (
    <div className="relative">
      {/* Subtle warm editorial glow behind preview */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[32px] bg-[radial-gradient(circle_at_70%_25%,rgba(184,93,59,0.16),transparent_60%),radial-gradient(circle_at_20%_85%,rgba(47,94,78,0.12),transparent_55%)] blur-xl pointer-events-none"
      />

      <div className="relative rounded-3xl border border-[#141413]/12 bg-[#FAF8F3] overflow-hidden shadow-[0_24px_60px_-24px_rgba(20,20,19,0.22)]">
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[#141413]/8 bg-[#FAF8F3]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B85D3B]" aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#57534E]">
              Live Preview
            </span>
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-full bg-[#F4F1EA] border border-[#141413]/8"
            role="group"
            aria-label="Featured projects"
          >
            {CASE_STUDIES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                title={item.title}
                aria-label={`Preview ${item.title}`}
                aria-pressed={activeIdx === idx}
                onClick={() => setActiveIdx(idx)}
                className={`px-3 py-1 rounded-full text-[11px] font-mono transition-[background-color,color,transform] active:scale-[0.97] cursor-pointer ${
                  activeIdx === idx
                    ? 'bg-[#141413] text-[#FAF8F3] shadow-xs'
                    : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                <span>{item.index}</span>
                <span className="hidden sm:inline">
                  {' '}
                  · {item.id === 'density' ? 'Density' : item.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(active)}
          aria-label={`Inspect ${active.title} case study`}
          className="group relative block w-full text-left cursor-pointer"
        >
          <ProjectPreview study={active} aspectClass="aspect-[16/10]" priority />
        </button>

        <div className="px-5 sm:px-6 py-4 border-t border-[#141413]/8 flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F3]">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5">
              <h2 className="text-sm sm:text-[15px] font-bold text-[#141413] truncate">
                {active.title}
              </h2>
              <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
                {active.palette.map((swatch) => (
                  <span
                    key={swatch.hex}
                    title={`${swatch.label} ${swatch.hex}`}
                    className="w-2.5 h-2.5 rounded-full border border-[#141413]/15"
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
              </div>
            </div>
            <p className="text-xs text-[#57534E] truncate mt-0.5">{active.tagline}</p>
          </div>

          <button
            type="button"
            onClick={() => onSelect(active)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] active:scale-[0.97] transition-[background-color,transform] shrink-0 cursor-pointer"
          >
            <span>Inspect Case</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [leadStudy, ...otherStudies] = CASE_STUDIES;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setContactOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#141413] relative selection:bg-[#B85D3B]/20 overflow-x-clip">
      <div className="paper-grain" />

      {/* Subtle Ambient Hero Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_75%_55%_at_75%_15%,rgba(184,93,59,0.09),transparent_70%),radial-gradient(ellipse_55%_45%_at_15%_20%,rgba(47,94,78,0.06),transparent_70%)]"
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-[#F4F1EA]/90 backdrop-blur-md border-b border-[#141413]/8">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-7 h-7 rounded-lg bg-[#141413] text-[#FAF8F3] text-xs font-mono font-semibold flex items-center justify-center group-hover:bg-[#B85D3B] transition-colors">
              AS
            </span>
            <span className="font-semibold text-sm tracking-tight text-[#141413]">
              Alok Sharma
            </span>
            <span className="hidden sm:inline text-xs font-mono text-[#57534E]">
              / UI &amp; UX Designer
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#57534E]"
          >
            <a href="#work" className="hover:text-[#141413] transition-colors">
              Work
            </a>
            <a href="#process" className="hover:text-[#141413] transition-colors">
              Process
            </a>
            <a href="#about" className="hover:text-[#141413] transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-[#141413] transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
            >
              <span>Let’s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden p-2 rounded-lg border border-[#141413]/15 text-[#141413]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="scroll-progress-bar h-[2px] w-full bg-[#B85D3B]" aria-hidden="true" />

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#141413]/10 bg-[#FAF8F3] px-5 py-4 space-y-3 text-sm font-medium">
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="block py-1">
              Selected Work
            </a>
            <a href="#process" onClick={() => setMobileMenuOpen(false)} className="block py-1">
              Design Process
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1">
              About &amp; Resume
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1">
              Contact
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setContactOpen(true);
              }}
              className="w-full py-2.5 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium"
            >
              Let’s Talk
            </button>
          </div>
        )}
      </header>

      <main className="relative">
        {/* Hero */}
        <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F3] border border-[#141413]/10 shadow-2xs text-xs font-medium text-[#141413]">
                <span className="relative flex h-2 w-2">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2F5E4E] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2F5E4E]" />
                </span>
                <span>Open for UI/UX &amp; Product Design roles</span>
              </div>

              <h1 className="text-[clamp(2.6rem,4.3vw,4.35rem)] font-bold tracking-[-0.03em] leading-[1.01] text-[#141413]">
                Crafting interfaces that feel{' '}
                <span className="font-serif italic font-normal text-[#B85D3B] text-[1.12em]">
                  effortless.
                </span>
              </h1>

              <p className="text-[15px] sm:text-base text-[#57534E] leading-relaxed max-w-md">
                I’m <strong className="font-semibold text-[#141413]">Alok Sharma</strong>, a UI/UX
                &amp; Product Designer who also ships production code. I turn complex ideas into
                calm, intuitive web products.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141413] text-[#FAF8F3] text-sm font-medium hover:bg-[#B85D3B] active:scale-[0.98] transition-[background-color,transform] shadow-sm"
                >
                  <span>Explore Case Studies</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF8F3] border border-[#141413]/12 text-[#141413] text-sm font-medium hover:bg-[#E9E4D8] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[#2F5E4E]" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F3]/80 border border-[#141413]/10 text-xs font-medium text-[#141413] hover:border-[#B85D3B]/40 hover:text-[#B85D3B] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F3]/80 border border-[#141413]/10 text-xs font-medium text-[#141413] hover:border-[#B85D3B]/40 hover:text-[#B85D3B] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#57534E]">
                  <MapPin className="w-3.5 h-3.5 text-[#B85D3B]" aria-hidden="true" />
                  <span>Gwalior, IN</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroSpotlight onSelect={setSelectedStudy} />
            </div>
          </div>

          {/* Open Editorial Highlights Strip (borderless, airy) */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-[#141413]/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-serif italic text-[#141413] tracking-tight">
                  {item.figure}
                </div>
                <div className="text-sm font-semibold text-[#141413]">{item.label}</div>
                <div className="text-xs text-[#57534E]">{item.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Work */}
        <section
          id="work"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#B85D3B]">
                Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] mt-1.5 text-[#141413]">
                Shipped products &amp;{' '}
                <span className="font-serif italic font-normal text-[1.08em]">case studies</span>
              </h2>
            </div>
            <p className="text-sm text-[#57534E] max-w-md">
              Every project below is live in production. Open any case study for UX decisions or
              visit the live product.
            </p>
          </div>

          {/* 01 Lead Showcase — Rich Dark Ink Feature Card */}
          <article className="group relative rounded-3xl bg-[#141413] text-[#FAF8F3] overflow-hidden shadow-[0_24px_60px_-24px_rgba(20,20,19,0.35)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#B85D3B]/20 blur-3xl"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <button
                type="button"
                onClick={() => setSelectedStudy(leadStudy)}
                aria-label={`Inspect ${leadStudy.title} case study`}
                className="lg:col-span-7 block w-full text-left p-4 sm:p-6 lg:p-7 cursor-pointer"
              >
                <div className="rounded-2xl overflow-hidden border border-white/10">
                  <ProjectPreview study={leadStudy} aspectClass="aspect-[16/10]" />
                </div>
              </button>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#E9E4D8]/70">
                    <span className="inline-flex items-center gap-1.5 text-[#E59877]">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {leadStudy.index} · Lead Case Study
                      </span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[#FAF8F3] text-[11px]">
                      {leadStudy.status}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-mono text-[#E9E4D8]/60">{leadStudy.category}</span>
                    <h3 className="text-3xl sm:text-[34px] font-bold tracking-[-0.02em] text-[#FAF8F3] mt-1">
                      {leadStudy.title}
                    </h3>
                  </div>

                  <p className="text-sm font-medium text-[#E59877]">{leadStudy.tagline}</p>

                  <p className="text-sm text-[#E9E4D8]/80 leading-relaxed">{leadStudy.summary}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {leadStudy.deliverables.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/8 border border-white/10 text-[#FAF8F3]/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-5 border-t border-white/12">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-[#E9E4D8]/65">{leadStudy.role}</span>
                    <div className="flex items-center gap-1.5" aria-label="Color palette">
                      {leadStudy.palette.map((swatch) => (
                        <span
                          key={swatch.hex}
                          title={`${swatch.label} (${swatch.hex})`}
                          className="w-3.5 h-3.5 rounded-full border border-white/25"
                          style={{ backgroundColor: swatch.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedStudy(leadStudy)}
                      className="px-5 py-2.5 rounded-full bg-[#FAF8F3] text-[#141413] text-xs font-semibold hover:bg-[#E59877] hover:text-[#141413] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
                    >
                      Read UX Case Study
                    </button>

                    <a
                      href={leadStudy.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/20 text-xs font-medium text-[#FAF8F3] hover:bg-white/10 active:scale-[0.98] transition-[background-color,transform]"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 02 & 03 Side-by-Side Showcase Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {otherStudies.map((study) => (
              <article
                key={study.id}
                className="group rounded-3xl border border-[#141413]/10 bg-[#FAF8F3] overflow-hidden flex flex-col justify-between shadow-[0_12px_36px_-20px_rgba(20,20,19,0.12)] hover:-translate-y-1 hover:shadow-[0_22px_48px_-20px_rgba(20,20,19,0.18)] hover:border-[#141413]/20 transition-[transform,box-shadow,border-color] duration-250"
              >
                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  aria-label={`Inspect ${study.title} case study`}
                  className="block w-full text-left p-3 sm:p-4 pb-0 cursor-pointer"
                >
                  <div className="rounded-2xl overflow-hidden border border-[#141413]/10">
                    <ProjectPreview study={study} aspectClass="aspect-[16/10]" />
                  </div>
                </button>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#57534E]">
                      <span>
                        {study.index} · {study.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E9E4D8] text-[#141413] text-[11px]">
                        {study.status}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-[27px] font-bold tracking-[-0.02em] text-[#141413]">
                      {study.title}
                    </h3>

                    <p className="text-sm font-medium text-[#B85D3B]">{study.tagline}</p>

                    <p className="text-sm text-[#57534E] leading-relaxed">{study.summary}</p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {study.deliverables.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-2.5 py-1 rounded-md bg-[#F4F1EA] border border-[#141413]/8 text-[#141413]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#141413]/8 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedStudy(study)}
                        className="px-4 py-2 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
                      >
                        Read UX Case Study
                      </button>

                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#141413]/14 bg-[#F4F1EA] text-xs font-medium text-[#141413] hover:bg-[#E9E4D8] active:scale-[0.98] transition-[background-color,transform]"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="flex items-center gap-1.5" aria-label="Color palette">
                      {study.palette.map((swatch) => (
                        <span
                          key={swatch.hex}
                          title={`${swatch.label} (${swatch.hex})`}
                          className="w-3.5 h-3.5 rounded-full border border-[#141413]/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Design Process */}
        <section
          id="process"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-t border-[#141413]/10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#B85D3B]">
                How I Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] mt-1.5 text-[#141413]">
                From rough idea to{' '}
                <span className="font-serif italic font-normal text-[1.08em]">
                  shipped interface
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#57534E] max-w-md">
              A repeatable loop that keeps user friction low and bridges Figma thinking straight
              into production React components.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 sm:p-7 rounded-2xl bg-[#FAF8F3] border border-[#141413]/10 flex flex-col justify-between gap-6 hover:-translate-y-0.5 hover:border-[#B85D3B]/35 hover:shadow-[0_14px_30px_-18px_rgba(20,20,19,0.14)] transition-[transform,border-color,box-shadow] duration-200"
              >
                <span className="text-4xl font-serif italic text-[#B85D3B]/85 leading-none">
                  {step.num}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#141413] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About & Resume Snapshot */}
        <section
          id="about"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-t border-[#141413]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#B85D3B] block">
                About &amp; Resume
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#141413]">
                Designer mindset,{' '}
                <span className="font-serif italic font-normal text-[1.08em]">builder hands</span>.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                <p>
                  I’m pursuing my B.Tech in Computer Science Engineering (2024–2028) at Vikrant
                  University, Gwalior, and working independently on digital products since May 2025.
                </p>
                <p>
                  Because I both design user flows and implement them in React, TypeScript, and
                  Tailwind CSS, clients get interfaces that are thoughtful, fast, and ready for real
                  users.
                </p>
              </div>

              <div className="pt-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#57534E] block mb-3">
                  Capabilities &amp; Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {TOOLKIT.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3.5 py-1.5 rounded-full bg-[#FAF8F3] border border-[#141413]/10 text-[#141413] font-medium hover:border-[#B85D3B]/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#FAF8F3] border border-[#141413]/10 p-6 sm:p-8 shadow-[0_14px_38px_-22px_rgba(20,20,19,0.14)] flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#141413]/10 pb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
                    Resume Snapshot
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#57534E]">
                    <MapPin className="w-3.5 h-3.5 text-[#B85D3B]" aria-hidden="true" />
                    Gwalior, India
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#141413]">
                        UI/UX Designer &amp; Full-Stack Builder
                      </h3>
                      <p className="text-xs text-[#57534E] mt-0.5">Independent · Remote</p>
                    </div>
                    <span className="text-xs font-mono text-[#57534E] shrink-0">
                      May 2025 – Present
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4 pt-3 border-t border-[#141413]/10">
                    <div>
                      <h3 className="text-sm font-bold text-[#141413]">
                        B.Tech in Computer Science Engineering
                      </h3>
                      <p className="text-xs text-[#57534E] mt-0.5">Vikrant University</p>
                    </div>
                    <span className="text-xs font-mono text-[#57534E] shrink-0">2024 – 2028</span>
                  </div>

                  <div className="pt-3 border-t border-[#141413]/10 space-y-1.5">
                    <span className="text-xs font-mono text-[#57534E]">Key Shipped Work</span>
                    <p className="text-[13px] text-[#141413]/85 leading-relaxed">
                      Arambh (Gamified Coding Platform) · Posham Pa (Organic Restaurant Website) ·
                      Density Resume Builder (ATS Checker &amp; AI Rewriter) · Praman (Healthcare
                      SaaS)
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#141413]/10 flex flex-wrap items-center gap-5 text-xs font-medium text-[#141413]">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B85D3B] transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#B85D3B] transition-colors"
                >
                  <span>GitHub Repositories</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section
          id="contact"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 pt-4"
        >
          <div className="relative rounded-3xl bg-[#141413] text-[#FAF8F3] p-8 sm:p-12 lg:p-14 overflow-hidden shadow-[0_24px_60px_-24px_rgba(20,20,19,0.35)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 w-96 h-96 rounded-full bg-[#B85D3B]/25 blur-3xl"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl">
                <span className="text-xs font-mono uppercase tracking-wider text-[#E9E4D8]/70">
                  Let’s work together
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
                  Have a product that needs a{' '}
                  <span className="font-serif italic font-normal text-[#E59877] text-[1.08em]">
                    cleaner interface
                  </span>
                  ?
                </h2>
                <p className="text-sm text-[#E9E4D8]/80 leading-relaxed">
                  Open to UI/UX design collaborations, freelance web projects, and product
                  internships.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF8F3] text-[#141413] text-sm font-semibold hover:bg-[#E59877] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Start a Project</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-white/20 text-sm font-medium text-[#FAF8F3] hover:bg-white/10 active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[#86EFAC]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{EMAIL}</span>
                    </>
                  )}
                </button>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-[#FAF8F3] hover:bg-white/10 active:scale-[0.98] transition-[background-color,transform]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-[#FAF8F3] hover:bg-white/10 active:scale-[0.98] transition-[background-color,transform]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#141413]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57534E]">
          <span>© {new Date().getFullYear()} Alok Sharma · UI/UX &amp; Product Designer</span>
          <div className="flex flex-wrap items-center justify-center gap-5">
            {CASE_STUDIES.map((study) => (
              <a
                key={study.id}
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#141413] transition-colors"
              >
                {study.id === 'density' ? 'Density' : study.title}
              </a>
            ))}
            <span aria-hidden="true" className="text-[#141413]/20">
              ·
            </span>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onSelectStudy={setSelectedStudy}
      />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        email={EMAIL}
      />
    </div>
  );
}
