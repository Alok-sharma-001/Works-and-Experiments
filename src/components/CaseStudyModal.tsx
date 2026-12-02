import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/projects';
import { ProjectPreview } from './ProjectMockups';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onSelectStudy?: (study: CaseStudy) => void;
}

export function CaseStudyModal({ study, onClose, onSelectStudy }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (study) {
      if (!dialog.open) dialog.showModal();
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [study]);

  if (!study) return null;

  const currentIdx = CASE_STUDIES.findIndex((item) => item.id === study.id);
  const prevStudy =
    currentIdx >= 0
      ? CASE_STUDIES[(currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
      : null;
  const nextStudy =
    currentIdx >= 0 ? CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length] : null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="case-study-title"
      className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-2xl border border-[#141413]/15 bg-[#FAF8F3] text-[#141413] p-0 shadow-2xl overflow-hidden"
    >
      <div className="max-h-[86vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#141413]/10 bg-[#F4F1EA]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#57534E]">
              <span>{study.index}</span>
              <span>/</span>
              <span>{study.category}</span>
            </div>
            <h2 id="case-study-title" className="text-xl sm:text-2xl font-bold mt-1">
              {study.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-lg border border-[#141413]/15 text-[#141413] hover:bg-[#E9E4D8] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div ref={bodyRef} className="overflow-y-auto px-6 py-6 space-y-6">
          <div className="rounded-xl overflow-hidden border border-[#141413]/10">
            <ProjectPreview study={study} aspectClass="aspect-[16/9]" priority />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F4F1EA] border border-[#141413]/10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#57534E]">
                The Friction
              </span>
              <p className="text-sm text-[#141413]/90 mt-1.5 leading-relaxed">{study.problem}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F4F1EA] border border-[#141413]/10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#57534E]">
                UX Approach
              </span>
              <p className="text-sm text-[#141413]/90 mt-1.5 leading-relaxed">{study.uxApproach}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-3">
              Key Design Decisions
            </h3>
            <ul className="space-y-2.5">
              {study.decisions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#141413]/90 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B85D3B] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#141413]/10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#57534E] block mb-2">
                Palette Tokens
              </span>
              <div className="flex flex-wrap gap-2">
                {study.palette.map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white border border-[#141413]/10 text-xs"
                  >
                    <span
                      className="w-3 h-3 rounded-sm border border-[#141413]/15"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="font-medium">{swatch.label}</span>
                    <span className="font-mono text-[11px] text-[#57534E]">{swatch.hex}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#57534E] block mb-2">
                Built With
              </span>
              <div className="flex flex-wrap gap-1.5">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 rounded-md bg-[#E9E4D8] text-[#141413] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {onSelectStudy && prevStudy && nextStudy ? (
                <>
                  <button
                    type="button"
                    onClick={() => onSelectStudy(prevStudy)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#141413]/15 bg-[#F4F1EA] text-xs font-medium text-[#141413] hover:bg-[#E9E4D8] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{prevStudy.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectStudy(nextStudy)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#141413]/15 bg-[#F4F1EA] text-xs font-medium text-[#141413] hover:bg-[#E9E4D8] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
                  >
                    <span>{nextStudy.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </>
              ) : (
                <span className="text-xs font-mono text-[#57534E]">{study.role}</span>
              )}
            </div>
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] active:scale-[0.98] transition-[background-color,transform]"
            >
              <span>Open Live Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
