import React from 'react';
import { CaseStudy } from '../data/projects';

interface ProjectPreviewProps {
  study: Pick<CaseStudy, 'title' | 'domain' | 'image'>;
  aspectClass?: string;
  priority?: boolean;
}

export function ProjectPreview({
  study,
  aspectClass = 'aspect-[16/10]',
  priority = false,
}: ProjectPreviewProps) {
  return (
    <div className="w-full h-full bg-[#EAE5DB] p-3 sm:p-4 flex flex-col justify-center">
      <div className="rounded-xl overflow-hidden border border-[#141413]/15 bg-white shadow-sm flex flex-col">
        {/* Minimal Matte Browser Chrome */}
        <div className="h-7 px-3 bg-[#F4F1EA] border-b border-[#141413]/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#141413]/20" />
            <span className="w-2 h-2 rounded-full bg-[#141413]/20" />
            <span className="w-2 h-2 rounded-full bg-[#141413]/20" />
          </div>
          <span className="text-[10px] font-mono text-[#57534E] truncate">
            {study.domain}
          </span>
          <span className="w-6" aria-hidden="true" />
        </div>

        {/* Real Project Screenshot */}
        <div className={`${aspectClass} w-full overflow-hidden bg-[#141413]`}>
          <img
            src={study.image}
            alt={`${study.title} live product interface`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      </div>
    </div>
  );
}
