import React from 'react';
import { SlideMeta } from '../data/presentationData';

export const MotaEngilLogo: React.FC<{ variant?: 'dark' | 'light' }> = ({ variant = 'light' }) => {
  const textColor = variant === 'dark' ? '#FFFFFF' : '#0B2545';
  const subColor = variant === 'dark' ? '#CBD5E1' : '#5B6773';
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="grid grid-cols-2 gap-0.5 w-6 h-6 shrink-0" aria-hidden="true">
        <span className="bg-[#F39200] rounded-[1px]" />
        <span className="bg-[#0073C6] rounded-[1px]" />
        <span className="bg-[#E87722] rounded-[1px]" />
        <span className="bg-[#00579D] rounded-[1px]" />
      </div>
      <div className="leading-none">
        <div
          className="font-display font-extrabold tracking-[0.06em] text-[13px] whitespace-nowrap"
          style={{ color: textColor }}
        >
          MOTA-ENGIL
        </div>
        <div
          className="text-[8.5px] font-semibold tracking-[0.28em] mt-0.5 text-center"
          style={{ color: subColor }}
        >
          ANGOLA
        </div>
      </div>
    </div>
  );
};

export const StartMeBrandLockup: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <img
        src={`${import.meta.env.BASE_URL}assets/aistudio/starteMe_8d818f35.png`}
        alt="START@ME Global Talent Program"
        referrerPolicy="no-referrer"
        className={compact ? 'h-8 w-auto object-contain rounded bg-white/95 px-1.5 py-0.5' : 'h-12 w-auto object-contain rounded-md bg-white px-2.5 py-1'}
      />
    </div>
  );
};

interface SlideFrameProps {
  meta: SlideMeta;
  subtitle?: string;
  children: React.ReactNode;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({ meta, subtitle, children }) => {
  if (meta.theme === 'navy') {
    return (
      <div className="w-[1280px] h-[720px] bg-[#0B2545] text-white flex flex-col justify-between p-12 relative overflow-hidden">
        {/* Subtle structural corner line accent */}
        <div className="absolute top-0 left-0 w-1.5 h-full bg-[#E87722]" aria-hidden="true" />
        {children}
      </div>
    );
  }

  return (
    <div className="w-[1280px] h-[720px] bg-[#F8FAFC] text-[#132238] flex flex-col justify-between px-12 pt-8 pb-7 relative overflow-hidden">
      {/* Top 2px corporate rule */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0B2545] via-[#00579D] to-[#E87722]" aria-hidden="true" />

      {/* Header */}
      <header className="flex items-start justify-between gap-8 pb-4 border-b border-[#DCE3EC] shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#00579D]">
            <span className="font-mono-num text-[#E87722]">{meta.code}</span>
            <span aria-hidden="true">·</span>
            <span>{meta.section}</span>
          </div>
          <h2 className="font-display font-bold text-[24px] leading-[1.18] tracking-[-0.015em] text-[#0B2545] mt-1">
            {meta.title}
          </h2>
          {subtitle && (
            <p className="text-[13.5px] text-[#5B6773] mt-1 leading-snug max-w-[920px]">
              {subtitle}
            </p>
          )}
        </div>
        <div className="shrink-0 pt-0.5">
          <MotaEngilLogo variant="light" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 min-h-0 py-4 flex flex-col justify-between">
        {children}
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-between pt-3 border-t border-[#DCE3EC] text-[11px] text-[#5B6773] shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#0B2545]">START@ME · Edição 2026/2027</span>
          <span aria-hidden="true">·</span>
          <span>Mota-Engil Angola · RHD &amp; Formação</span>
        </div>
        <div className="font-mono-num font-semibold text-[#0B2545]">
          {meta.code} / 17
        </div>
      </footer>
    </div>
  );
};
