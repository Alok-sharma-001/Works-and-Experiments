import React from 'react';
import { CaseStudy } from '../data/projects';

interface ProjectPreviewProps {
  study: Pick<CaseStudy, 'title' | 'domain' | 'image'>;
  aspectClass?: string;
  priority?: boolean;
  compact?: boolean;
}

export function ProjectPreview({
  study,
  aspectClass = 'aspect-[16/10]',
  priority = false,
  compact = false,
}: ProjectPreviewProps) {
  return (
    <div
      className={`w-full h-full bg-[#EAE5DB] flex flex-col justify-center ${
        compact ? 'p-2 sm:p-2.5' : 'p-2.5 sm:p-3.5'
      }`}
    >
      <div className="rounded-xl overflow-hidden border border-[#141413]/12 bg-white shadow-xs flex flex-col">
        {/* Minimal Browser Chrome */}
        <div className="h-6 px-3 bg-[#F4F1EA] border-b border-[#141413]/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-1.5 h-1.5 rounded-full bg-[#141413]/25" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#141413]/25" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#141413]/25" />
          </div>
          <span className="text-[10px] font-mono text-[#57534E] truncate">
            {study.domain}
          </span>
          <span className="w-5" aria-hidden="true" />
        </div>

        {/* Real Project Screenshot */}
        <div className={`${aspectClass} w-full overflow-hidden bg-[#F4F1EA]`}>
          <img
            src={study.image}
            alt={`${study.title} live product interface`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            className="block w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      </div>
    </div>
  );
}
