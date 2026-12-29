import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ALLOSTERIC_EQUIVALENCE,
  CASE_DIVERGENCE_MATRIX,
  CONFLICT_CYCLE_STAGES,
  MACRO_EVENTS_MATRIX,
} from '../data/seedFramework';
import { RevealSection } from './RevealSection';

interface FrameworkViewProps {
  onOpenArticle: (articleId: string) => void;
}

export const FrameworkView: React.FC<FrameworkViewProps> = ({ onOpenArticle }) => {
  const [activeStage, setActiveStage] = useState<number>(1);
  const selectedStage =
    CONFLICT_CYCLE_STAGES.find((s) => s.step === activeStage) || CONFLICT_CYCLE_STAGES[0];

  return (
    <div className="archival-grain min-h-screen">
      {/* Masthead */}
      <section className="border-b border-[#ece6da]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-18">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
            Coherence Check · Analytical Framework
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#ece6da] mt-3 max-w-4xl headline-balance">
            How Institutional Memory Diverges From Human Recall — And Becomes Power
          </h1>
          <p className="font-serif text-lg text-[#b5aea0] mt-4 max-w-3xl leading-relaxed">
            Every major event — whether an individual arrest or a global pandemic — produces three
            competing records: lived Subject Memory, static System Memory, and mediated Narrative
            Memory. Whoever controls the memory controls the meaning.
          </p>
        </div>
      </section>

      {/* SECTION 1: Three-Tier Memory Model */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 border-b border-[#ece6da]/12">
        <RevealSection>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
            01. The Three-Tier Memory Model
          </p>
          <h2 className="font-display text-3xl font-bold uppercase text-[#ece6da] mt-1.5">
            Three Competing Archives of Every Event
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="p-6 bg-[#151413] border border-[#ece6da]/14">
              <p className="font-mono text-xs text-[#c59b57] uppercase tracking-wider">
                Tier I · Personal Truth
              </p>
              <h3 className="font-display text-2xl font-bold text-[#ece6da] mt-2">
                Subject Memory
              </h3>
              <p className="font-serif text-sm text-[#c8c1b4] mt-3 leading-relaxed">
                Fluid, emotional, contextual, and reconstructed as a person learns, heals, and
                integrates new clarity. Healthy human memory can say: “I remember this — but I am
                seeing it differently now.”
              </p>
              <p className="font-mono text-[11px] text-[#847d70] mt-4 pt-3 border-t border-[#ece6da]/10">
                Behavior: Adaptive · Meaning-based · Continuous
              </p>
            </div>

            <div className="p-6 bg-[#151413] border border-[#c83e32]/35">
              <p className="font-mono text-xs text-[#c83e32] uppercase tracking-wider">
                Tier II · Institutional Truth
              </p>
              <h3 className="font-display text-2xl font-bold text-[#ece6da] mt-2">
                System Memory
              </h3>
              <p className="font-serif text-sm text-[#c8c1b4] mt-3 leading-relaxed">
                Static, archived, procedural, and compartmentalized. Courts, police, hospitals, and
                agencies preserve timestamps and labels — even after dismissals — and treat human
                reinterpretation as “instability.”
              </p>
              <p className="font-mono text-[11px] text-[#847d70] mt-4 pt-3 border-t border-[#ece6da]/10">
                Behavior: Rigid · Decontextualized · Predictive
              </p>
            </div>

            <div className="p-6 bg-[#151413] border border-[#ece6da]/14">
              <p className="font-mono text-xs text-[#b5aea0] uppercase tracking-wider">
                Tier III · Narrative Engine
              </p>
              <h3 className="font-display text-2xl font-bold text-[#ece6da] mt-2">
                Media Memory
              </h3>
              <p className="font-serif text-sm text-[#c8c1b4] mt-3 leading-relaxed">
                Curated, competitive, and emotionally charged. Acting as the narrative-producing
                organ of hegemony, media binds at a separate site — altering how both lived truth
                and official archives are read by the public.
              </p>
              <p className="font-mono text-[11px] text-[#847d70] mt-4 pt-3 border-t border-[#ece6da]/10">
                Behavior: Selective · Polarized · Reactive
              </p>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* SECTION 2: 9-Case Divergence Matrix */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 border-b border-[#ece6da]/12">
        <RevealSection>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
            02. Case-by-Case Record Audit (2021–2026)
          </p>
          <h2 className="font-display text-3xl font-bold uppercase text-[#ece6da] mt-1.5">
            Nine Court Dockets: Human Recall vs. System Recall
          </h2>
          <p className="font-serif text-sm sm:text-base text-[#b5aea0] mt-2 max-w-3xl">
            Each arrest was processed as an isolated institutional “session” carrying forward prior
            risk labels while stripping away the surrounding trauma, context, and dismissals.
          </p>

          <div className="mt-8 overflow-x-auto border border-[#ece6da]/14">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#181715] border-b border-[#ece6da]/14 font-mono text-[11px] uppercase tracking-wider text-[#9c9588]">
                  <th className="py-3.5 px-4 w-[18%]">Case No. / Period</th>
                  <th className="py-3.5 px-4 w-[35%] text-[#c59b57]">Human Memory (Lived)</th>
                  <th className="py-3.5 px-4 w-[32%] text-[#c83e32]">System Memory (Archived)</th>
                  <th className="py-3.5 px-4 w-[15%]">Dossier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ece6da]/10 text-sm">
                {CASE_DIVERGENCE_MATRIX.map((row) => (
                  <tr
                    key={row.caseNumber}
                    className="bg-[#121110] hover:bg-[#191816] transition-colors align-top"
                  >
                    <td className="py-4 px-4 font-mono text-xs tabular-case">
                      <p className="text-[#ece6da] font-semibold">{row.caseNumber}</p>
                      <p className="text-[#9c9588] mt-1">{row.period}</p>
                      <p className="text-[#847d70] mt-1">{row.statusLabel}</p>
                    </td>
                    <td className="py-4 px-4 font-serif text-[#d6cfc2] leading-relaxed">
                      {row.humanMemory}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-[#e0b8b4] leading-relaxed">
                      {row.systemMemory}
                    </td>
                    <td className="py-4 px-4">
                      {row.linkedArticleId && (
                        <button
                          type="button"
                          onClick={() => onOpenArticle(row.linkedArticleId!)}
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#c59b57] hover:underline whitespace-nowrap cursor-pointer"
                        >
                          Read
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealSection>
      </section>

      {/* SECTION 3: Interactive 7-Stage Cycle of Narrative Conflict */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 border-b border-[#ece6da]/12">
        <RevealSection>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
            03. Mechanics of Systemic Power
          </p>
          <h2 className="font-display text-3xl font-bold uppercase text-[#ece6da] mt-1.5">
            The 7-Stage Cycle of Narrative Conflict
          </h2>
          <p className="font-serif text-sm sm:text-base text-[#b5aea0] mt-2 max-w-3xl">
            Select any stage below to examine how institutional equilibrium absorbs dissent — and
            how Subject-Side Reclamation breaks the loop.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8 items-start">
            {/* Stage Selector Rail */}
            <div className="lg:col-span-5 space-y-2" role="tablist" aria-label="7 stages of narrative conflict">
              {CONFLICT_CYCLE_STAGES.map((stage) => {
                const isSelected = stage.step === activeStage;
                return (
                  <button
                    key={stage.step}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => setActiveStage(stage.step)}
                    className={`w-full text-left px-4 py-3.5 border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#ece6da] text-[#141312] border-[#ece6da]'
                        : 'bg-[#151413] text-[#ece6da] border-[#ece6da]/12 hover:border-[#c59b57]/50'
                    }`}
                  >
                    <span className="font-display text-base uppercase tracking-wide font-semibold">
                      <span className="font-mono text-xs mr-2.5 opacity-70 tabular-case">
                        0{stage.step}
                      </span>
                      {stage.name}
                    </span>
                    <span
                      className={`font-mono text-[11px] shrink-0 ${
                        isSelected ? 'text-[#7a2a22]' : 'text-[#847d70]'
                      }`}
                    >
                      {stage.role}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspector */}
            <div className="lg:col-span-7 bg-[#151413] border border-[#ece6da]/16 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c83e32] tabular-case">
                Stage 0{selectedStage.step} of 07 · {selectedStage.role}
              </p>
              <h3 className="font-display text-3xl font-bold uppercase text-[#ece6da] mt-2">
                {selectedStage.name}
              </h3>

              <p className="font-serif text-base sm:text-lg text-[#d6cfc2] mt-4 leading-relaxed">
                {selectedStage.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#ece6da]/12">
                <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
                  Application to the Washington State Dossier
                </p>
                <p className="font-serif text-sm sm:text-base text-[#b5aea0] mt-2 leading-relaxed">
                  {selectedStage.caseIllustration}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#ece6da]/12 flex items-center justify-between">
                <button
                  type="button"
                  disabled={activeStage <= 1}
                  onClick={() => setActiveStage((s) => Math.max(1, s - 1))}
                  className="px-4 py-2 font-mono text-xs uppercase tracking-wider border border-[#ece6da]/20 text-[#ece6da] disabled:opacity-35 hover:border-[#c59b57] cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous Stage
                </button>
                <button
                  type="button"
                  disabled={activeStage >= 7}
                  onClick={() => setActiveStage((s) => Math.min(7, s + 1))}
                  className="px-4 py-2 font-mono text-xs uppercase tracking-wider bg-[#c83e32] text-white disabled:opacity-35 hover:bg-[#a93228] cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Stage
                </button>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* SECTION 4: Macro Collective Events & Biochemical Analogy */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-16">
        <RevealSection>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
            04. Different Scale, Same Architecture
          </p>
          <h2 className="font-display text-3xl font-bold uppercase text-[#ece6da] mt-1.5">
            Macro Collective Ruptures (2020–2024)
          </h2>

          <div className="mt-6 overflow-x-auto border border-[#ece6da]/14">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#181715] border-b border-[#ece6da]/14 font-mono text-[11px] uppercase tracking-wider text-[#9c9588]">
                  <th className="py-3.5 px-4 w-[18%]">Event</th>
                  <th className="py-3.5 px-4 w-[27%] text-[#c59b57]">Subject Memory</th>
                  <th className="py-3.5 px-4 w-[27%] text-[#c83e32]">System Memory</th>
                  <th className="py-3.5 px-4 w-[28%] text-[#ece6da]">Media / Narrative Memory</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ece6da]/10 text-sm">
                {MACRO_EVENTS_MATRIX.map((row) => (
                  <tr key={row.event} className="bg-[#121110] align-top">
                    <td className="py-4 px-4 font-mono text-xs">
                      <p className="text-[#ece6da] font-semibold">{row.event}</p>
                      <p className="text-[#847d70] mt-1 tabular-case">{row.period}</p>
                    </td>
                    <td className="py-4 px-4 font-serif text-[#d6cfc2] leading-relaxed">
                      {row.subjectMemory}
                    </td>
                    <td className="py-4 px-4 font-serif text-[#b5aea0] leading-relaxed">
                      {row.systemMemory}
                    </td>
                    <td className="py-4 px-4 font-serif text-[#b5aea0] leading-relaxed">
                      {row.mediaMemory}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealSection>

        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
                05. Structural Analogy
              </p>
              <h2 className="font-display text-3xl font-bold uppercase text-[#ece6da] mt-1.5">
                Allosteric Modulation &amp; Reactive Mediation
              </h2>
              <p className="font-serif text-base text-[#b5aea0] mt-4 leading-relaxed">
                Media creates a third memory the same way an allosteric modulator alters a
                biochemical receptor: binding at a separate regulatory site without erasing the
                primary signal, yet transforming its downstream meaning.
              </p>
              <div className="mt-6 p-5 bg-[#151413] border border-[#ece6da]/12 space-y-3 text-sm">
                <p className="font-mono text-xs text-[#c59b57] uppercase">
                  Generative –ation (Builds Structure)
                </p>
                <p className="font-serif text-[#c8c1b4]">
                  Formation → Identification → Coordination → Utilization → Edification → Revelation
                  (e.g., Reclamation, Civilization, Organization).
                </p>
                <p className="font-mono text-xs text-[#c83e32] uppercase pt-2 border-t border-[#ece6da]/10">
                  Reactive –ation (Alters State Without Edifying)
                </p>
                <p className="font-serif text-[#c8c1b4]">
                  Instantaneous, switch-like distortion (e.g., Mediation, Modulation, Agitation,
                  Deviation).
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 border border-[#ece6da]/14 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#181715] border-b border-[#ece6da]/14 font-mono text-[11px] uppercase tracking-wider text-[#9c9588]">
                    <th className="py-3.5 px-4">Demopocrisy Narrative Model</th>
                    <th className="py-3.5 px-4">Biochemical Equivalent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ece6da]/10 text-sm">
                  {ALLOSTERIC_EQUIVALENCE.map((row) => (
                    <tr key={row.narrative} className="bg-[#121110]">
                      <td className="py-3.5 px-4 font-mono text-xs text-[#ece6da] font-medium">
                        {row.narrative}
                      </td>
                      <td className="py-3.5 px-4 font-serif text-[#c8c1b4]">{row.biochemical}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
};
