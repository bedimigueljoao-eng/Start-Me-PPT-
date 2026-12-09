import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Printer,
  LayoutGrid,
  Download,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { SLIDES_META } from './data/presentationData';
import {
  Slide01Cover,
  Slide02CurrentState,
  Slide03InitialPlan,
  Slide04Diagnostic,
  Slide05Population,
} from './components/slides/SlidesPart1';
import {
  Slide06Architecture,
  Slide07Cadence,
  Slide08BuddyAndRoles,
  Slide09RotationsAndExcel,
  Slide10CommitteesAndCriteria,
} from './components/slides/SlidesPart2';
import {
  Slide11Simulator,
  Slide12TeamBuilding,
  Slide13IndicatorsRisks,
  Slide14TechPlanFuture,
  Slide15FutureIdeas,
  Slide16ConsolidatedPlan,
  Slide17FinalDecisions,
} from './components/slides/SlidesPart3';

const SLIDE_COMPONENTS: React.FC[] = [
  Slide01Cover,
  Slide02CurrentState,
  Slide03InitialPlan,
  Slide04Diagnostic,
  Slide05Population,
  Slide06Architecture,
  Slide07Cadence,
  Slide08BuddyAndRoles,
  Slide09RotationsAndExcel,
  Slide10CommitteesAndCriteria,
  Slide11Simulator,
  Slide12TeamBuilding,
  Slide13IndicatorsRisks,
  Slide14TechPlanFuture,
  Slide15FutureIdeas,
  Slide16ConsolidatedPlan,
  Slide17FinalDecisions,
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scale, setScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);

  const totalSlides = SLIDE_COMPONENTS.length;
  const currentMeta = SLIDES_META[currentIndex];
  const ActiveSlide = SLIDE_COMPONENTS[currentIndex];

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const updateScale = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const padX = isFullscreen ? 24 : 40;
    const padY = isFullscreen ? 24 : 32;
    const availW = Math.max(320, stage.clientWidth - padX);
    const availH = Math.max(240, stage.clientHeight - padY);
    const nextScale = Math.min(availW / 1280, availH / 720, 1.35);
    setScale(nextScale);
  }, [isFullscreen]);

  useEffect(() => {
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [updateScale]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'g' || e.key === 'G') {
        setShowOverview((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key === 'Escape' && showOverview) {
        setShowOverview(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, showOverview, toggleFullscreen]);

  return (
    <div className={`min-h-screen bg-[#0B192C] text-white ${isFullscreen ? 'fullscreen-active' : ''}`}>
      {/* Top Bar — 3 Zones Contract */}
      <header className="no-print h-14 px-5 bg-[#071930] border-b border-white/10 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <div className="font-display font-bold text-[14px] tracking-tight text-white whitespace-nowrap shrink-0">
          START@ME 2026/2027 · Mota-Engil Angola
        </div>

        {/* Zone 2: Concise Slide Jump & Navigation */}
        <nav className="hidden lg:flex items-center gap-5 text-[12.5px] font-medium text-slate-300">
          <button
            type="button"
            onClick={() => setCurrentIndex(0)}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentIndex <= 2 ? 'text-[#F39200] font-semibold' : ''}`}
          >
            Plano Inicial
          </button>
          <button
            type="button"
            onClick={() => setCurrentIndex(3)}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentIndex >= 3 && currentIndex <= 4 ? 'text-[#F39200] font-semibold' : ''}`}
          >
            Diagnóstico
          </button>
          <button
            type="button"
            onClick={() => setCurrentIndex(5)}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentIndex >= 5 && currentIndex <= 12 && currentIndex !== 10 ? 'text-[#F39200] font-semibold' : ''}`}
          >
            Implementações
          </button>
          <button
            type="button"
            onClick={() => setCurrentIndex(10)}
            className={`flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentIndex === 10 ? 'text-[#F39200] font-semibold' : ''}`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Simulador 100 pts</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentIndex(13)}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentIndex >= 13 && currentIndex <= 14 ? 'text-[#F39200] font-semibold' : ''}`}
          >
            Próxima Edição
          </button>
          <button
            type="button"
            onClick={() => setCurrentIndex(15)}
            className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${currentIndex >= 15 ? 'text-[#F39200] font-semibold' : ''}`}
          >
            Consolidado &amp; CEO
          </button>
        </nav>

        {/* Zone 3: Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowOverview(true)}
            title="Índice de Slides (G)"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-[12px] font-medium whitespace-nowrap transition-colors"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="font-mono-num">{currentMeta.code} / 17</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            title="Imprimir / Exportar PDF 16:9"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-[12px] font-medium whitespace-nowrap transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">PDF</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title="Modo Projetor / Ecrã Inteiro (F)"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-[12px] font-medium whitespace-nowrap transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{isFullscreen ? 'Sair' : 'Projetor'}</span>
          </button>

          <a
            href={`${import.meta.env.BASE_URL}START_ME_2026-2027_Apresentacao_CEO.html`}
            download="START_ME_2026-2027_Apresentacao_CEO.html"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#E87722] hover:bg-[#F39200] text-white text-[12px] font-semibold whitespace-nowrap transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>HTML5 Único</span>
          </a>
        </div>
      </header>

      {/* Presentation Viewport Stage */}
      <div ref={stageRef} className="no-print slide-stage-wrapper">
        <div
          className="slide-canvas rounded-sm"
          style={{ transform: `scale(${scale})` }}
        >
          <ActiveSlide />
        </div>

        {/* Left / Right Floating Slide Controls */}
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0}
          aria-label="Slide anterior"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071930]/80 hover:bg-[#00579D] disabled:opacity-25 disabled:pointer-events-none border border-white/15 flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={currentIndex === totalSlides - 1}
          aria-label="Próximo slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071930]/80 hover:bg-[#00579D] disabled:opacity-25 disabled:pointer-events-none border border-white/15 flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Progress Indicator in Fullscreen */}
        {isFullscreen && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-[#071930]/90 border border-white/15 rounded-full px-4 py-1.5 text-[12px]">
            <button type="button" onClick={goPrev} disabled={currentIndex === 0} className="disabled:opacity-30">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono-num">{currentMeta.code} / 17 · {currentMeta.shortTitle}</span>
            <button type="button" onClick={goNext} disabled={currentIndex === totalSlides - 1} className="disabled:opacity-30">
              <ChevronRight className="w-4 h-4" />
            </button>
            <button type="button" onClick={toggleFullscreen} className="ml-2 text-[#F39200] font-semibold">
              Sair
            </button>
          </div>
        )}
      </div>

      {/* Overview Modal */}
      {showOverview && (
        <div className="no-print fixed inset-0 z-50 bg-[#071930]/95 backdrop-blur-sm p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/15 mb-6">
              <div>
                <h3 className="font-display font-bold text-[20px] text-white">Índice Executivo da Apresentação</h3>
                <p className="text-[13px] text-slate-300">Selecione qualquer slide para navegar diretamente (Atalho: tecla G)</p>
              </div>
              <button
                type="button"
                onClick={() => setShowOverview(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SLIDES_META.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowOverview(false);
                  }}
                  className={`text-left p-4 rounded-lg border transition-colors ${
                    idx === currentIndex
                      ? 'bg-[#00579D] border-[#F39200] text-white'
                      : 'bg-[#0F2D52] border-white/10 hover:border-white/30 text-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono-num text-[#F39200] mb-1">
                    <span>SLIDE {s.code}</span>
                    <span className="text-slate-300">{s.sectionIndex}/5</span>
                  </div>
                  <div className="font-display font-bold text-[14px] leading-snug">{s.shortTitle}</div>
                  <div className="text-[11.5px] text-slate-300 mt-1 line-clamp-2">{s.title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hidden Print Deck — Renders ALL 17 slides cleanly on @media print */}
      <div className="hidden print-deck-container">
        {SLIDE_COMPONENTS.map((SlideComp, i) => (
          <div key={i} className="print-slide-page">
            <div className="print-slide-inner">
              <SlideComp />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
