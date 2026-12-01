import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import { CASE_STUDIES, CaseStudy, PROCESS_STEPS, TOOLKIT } from './data/projects';
import { ProjectPreview } from './components/ProjectMockups';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';

const EMAIL = 'aloksharma.dev0@gmail.com';
const GITHUB_URL = 'https://github.com/Alok-sharma-001';

function HeroSpotlight({ onSelect }: { onSelect: (study: CaseStudy) => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = CASE_STUDIES[activeIdx];

  return (
    <div className="rounded-2xl border border-[#141413]/15 bg-[#FAF8F3] overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-[#141413]/10 bg-[#F4F1EA]">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#57534E]">
          Featured Preview
        </span>
        <div className="flex items-center gap-1">
          {CASE_STUDIES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                activeIdx === idx
                  ? 'bg-[#141413] text-[#FAF8F3]'
                  : 'text-[#57534E] hover:bg-[#E9E4D8] hover:text-[#141413]'
              }`}
            >
              {item.index}
            </button>
          ))}
        </div>
      </div>

      <div className="group cursor-pointer" onClick={() => onSelect(active)}>
        <ProjectPreview study={active} aspectClass="aspect-[16/10]" />
      </div>

      <div className="px-5 py-4 border-t border-[#141413]/10 flex items-center justify-between gap-3 bg-[#FAF8F3]">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-[#141413] truncate">{active.title}</h2>
          <p className="text-xs text-[#57534E] truncate">{active.category}</p>
        </div>
        <button
          type="button"
          onClick={() => onSelect(active)}
          className="px-3.5 py-1.5 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] transition-colors shrink-0 cursor-pointer"
        >
          Inspect
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <div className="min-h-screen bg-[#F4F1EA] text-[#141413] relative selection:bg-[#B85D3B]/20">
      <div className="paper-grain" />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-[#F4F1EA]/95 backdrop-blur-md border-b border-[#141413]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-7 h-7 rounded-md bg-[#141413] text-[#FAF8F3] text-xs font-mono font-semibold flex items-center justify-center group-hover:bg-[#B85D3B] transition-colors">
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
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] transition-colors cursor-pointer"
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

      <main>
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF8F3] border border-[#141413]/12 text-xs font-medium text-[#141413]">
                <span className="w-2 h-2 rounded-full bg-[#2F5E4E]" />
                <span>Open for UI/UX &amp; Product Design roles</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.02] text-[#141413]">
                Crafting interfaces that feel{' '}
                <span className="font-serif italic font-normal text-[#B85D3B] text-[1.12em]">
                  effortless.
                </span>
              </h1>

              <p className="text-[15px] sm:text-base text-[#57534E] leading-relaxed max-w-lg">
                I’m <strong className="font-semibold text-[#141413]">Alok Sharma</strong>, a UI/UX
                &amp; Product Designer who also ships production code. I turn complex ideas into
                calm, intuitive web products.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141413] text-[#FAF8F3] text-sm font-medium hover:bg-[#B85D3B] transition-colors"
                >
                  <span>Explore Case Studies</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF8F3] border border-[#141413]/15 text-[#141413] text-sm font-medium hover:bg-[#E9E4D8] transition-colors cursor-pointer"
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
            </div>

            <div className="lg:col-span-6">
              <HeroSpotlight onSelect={setSelectedStudy} />
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section
          id="work"
          className="border-t border-[#141413]/10 py-16 sm:py-24 max-w-6xl mx-auto px-5 sm:px-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#B85D3B]">
                Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] mt-1.5 text-[#141413]">
                Shipped products &amp;{' '}
                <span className="font-serif italic font-normal text-[1.08em]">case studies</span>
              </h2>
            </div>
            <p className="text-sm text-[#57534E] max-w-sm">
              Every project below is live in production. Open any case study for UX decisions or
              visit the live product.
            </p>
          </div>

          <div className="space-y-8">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="group rounded-2xl border border-[#141413]/12 bg-[#FAF8F3] overflow-hidden hover:border-[#141413]/25 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Real Live Product Screenshot */}
                  <div
                    onClick={() => setSelectedStudy(study)}
                    className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#141413]/10 cursor-pointer"
                  >
                    <ProjectPreview study={study} />
                  </div>

                  {/* Case Study Copy */}
                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#57534E]">
                        <span>
                          {study.index} · {study.category}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E9E4D8] text-[#141413] text-[11px]">
                          {study.status}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[#141413]">
                        {study.title}
                      </h3>

                      <p className="text-sm font-medium text-[#B85D3B]">{study.tagline}</p>

                      <p className="text-sm text-[#57534E] leading-relaxed">{study.summary}</p>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {study.deliverables.map((item) => (
                          <span
                            key={item}
                            className="text-xs px-2.5 py-1 rounded-md bg-[#F4F1EA] border border-[#141413]/10 text-[#141413]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#141413]/10">
                      <button
                        type="button"
                        onClick={() => setSelectedStudy(study)}
                        className="px-4 py-2 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] transition-colors cursor-pointer"
                      >
                        Read UX Case Study
                      </button>

                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#141413]/15 bg-[#F4F1EA] text-xs font-medium text-[#141413] hover:bg-[#E9E4D8] transition-colors"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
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
          className="border-t border-[#141413]/10 py-16 sm:py-24 max-w-6xl mx-auto px-5 sm:px-8"
        >
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-wider text-[#B85D3B]">
              How I Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] mt-1.5 text-[#141413]">
              From rough idea to{' '}
              <span className="font-serif italic font-normal text-[1.08em]">shipped interface</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#141413]/12 flex flex-col justify-between gap-4"
              >
                <span className="text-xs font-mono text-[#B85D3B]">{step.num}</span>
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
          className="border-t border-[#141413]/10 py-16 sm:py-24 max-w-6xl mx-auto px-5 sm:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#B85D3B]">
                About &amp; Resume
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#141413]">
                Designer mindset,{' '}
                <span className="font-serif italic font-normal text-[1.08em]">builder hands</span>.
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                I’m pursuing my B.Tech in Computer Science Engineering (2024–2028) at Vikrant
                University, Gwalior, and working independently on digital products since May 2025.
              </p>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Because I both design user flows and implement them in React, TypeScript, and
                Tailwind CSS, clients get interfaces that are thoughtful, fast, and ready for real
                users.
              </p>

              <div className="pt-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#57534E] block mb-2.5">
                  Capabilities &amp; Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {TOOLKIT.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3 py-1.5 rounded-full bg-[#FAF8F3] border border-[#141413]/12 text-[#141413] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#FAF8F3] border border-[#141413]/12 p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-[#141413]/10 pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
                  Resume Snapshot
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#57534E]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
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
                    Density Resume Builder (ATS Checker &amp; AI Rewriter) · Arambh (Gamified
                    Coding Platform) · Posham Pa (Organic Restaurant Website) · Praman (Healthcare
                    SaaS)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section
          id="contact"
          className="border-t border-[#141413]/10 py-16 sm:py-24 max-w-6xl mx-auto px-5 sm:px-8"
        >
          <div className="rounded-2xl bg-[#141413] text-[#FAF8F3] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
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
                Open to UI/UX design collaborations, freelance web projects, and product internships.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF8F3] text-[#141413] text-sm font-medium hover:bg-[#E9E4D8] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Start a Project</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-white/20 text-sm font-medium text-[#FAF8F3] hover:bg-white/10 transition-colors cursor-pointer"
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
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-[#FAF8F3] hover:bg-white/10 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#141413]/10 py-8 max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57534E]">
        <span>© {new Date().getFullYear()} Alok Sharma · UI/UX &amp; Product Designer</span>
        <div className="flex items-center gap-5">
          <a
            href="https://www.densityresumebuilder.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#141413] transition-colors"
          >
            Density
          </a>
          <a
            href="https://arambh-l9ja8a2xx-alok-sharma-001s-projects.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#141413] transition-colors"
          >
            Arambh
          </a>
          <a
            href="https://hotel-website-58dqp88oo-alok-sharma-001s-projects.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#141413] transition-colors"
          >
            Posham Pa
          </a>
        </div>
      </footer>

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        email={EMAIL}
      />
    </div>
  );
}
