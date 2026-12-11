import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

interface YearGpaRow {
  year: string;
  weight: string;
  gpa: string;
  status?: 'completed' | 'ongoing';
}

const YEARLY_GPA_SUMMARY: YearGpaRow[] = [
  { year: 'Year 1', weight: '20%', gpa: '3.80', status: 'completed' },
  { year: 'Year 2', weight: '20%', gpa: '3.79', status: 'completed' },
  { year: 'Year 3', weight: '30%', gpa: 'Ongoing', status: 'ongoing' },
];

/**
 * Summarized university academic standing card displayed alongside the Education
 * timeline, presenting per-year GPA, current 3rd-year status, cumulative GPA, and class.
 */
export const UniversityGradingCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`bg-white/5 border border-purple-500/30 p-6 rounded-3xl backdrop-blur-md shadow-[0_0_25px_rgba(168,85,247,0.12)] hover:border-purple-400/60 hover:shadow-[0_0_32px_rgba(168,85,247,0.25)] transition-all flex flex-col justify-between gap-5 ${className}`}
    >
      {/* Top Section: Header & University Context */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-500/20 rounded-xl text-purple-300 border border-purple-400/30 shadow-[0_0_12px_rgba(168,85,247,0.25)]">
              <GraduationCap size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white leading-tight">
                University Grading
              </h3>
              <p className="text-[11px] font-mono text-purple-300 mt-0.5">
                3rd Year Undergraduate
              </p>
            </div>
          </div>

          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/35 shrink-0">
            Ongoing
          </span>
        </div>

        <p className="text-xs text-slate-300 font-light leading-relaxed pl-3 border-l border-purple-500/35 mb-5">
          B.Sc (Hons) Computing & Information Systems — Sabaragamuwa University of Sri Lanka.
          Summarized academic performance across completed years and current standing.
        </p>

        {/* Summarized GPA Table per Year */}
        <div className="rounded-2xl overflow-hidden border border-purple-500/20 bg-black/45">
          <div className="grid grid-cols-2 px-4 py-2.5 bg-purple-950/40 border-b border-purple-500/20 text-[11px] font-mono uppercase tracking-wider text-purple-300">
            <span>Academic Year</span>
            <span className="text-right">GPA</span>
          </div>

          <div className="divide-y divide-white/5">
            {YEARLY_GPA_SUMMARY.map((row) => (
              <div
                key={row.year}
                className="grid grid-cols-2 items-center px-4 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="text-slate-200 font-semibold">{row.year}</span>
                  <span className="text-[10px] font-mono text-slate-500">({row.weight})</span>
                </div>
                <span
                  className={`text-right font-mono font-bold ${
                    row.status === 'ongoing' ? 'text-amber-300' : 'text-emerald-300'
                  }`}
                >
                  {row.gpa}
                </span>
              </div>
            ))}
          </div>

          {/* Cumulative GPA Footer Row */}
          <div className="grid grid-cols-2 items-center px-4 py-3 bg-purple-500/10 border-t border-purple-500/25">
            <span className="text-xs font-bold text-white">Cumulative GPA</span>
            <span className="text-right font-mono text-sm font-extrabold text-purple-300">
              3.79 <span className="text-[11px] font-normal text-slate-400">/ 4.00</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section: Degree Class Highlight */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-400/30">
        <div className="flex items-center gap-2.5">
          <Award size={18} className="text-emerald-300 shrink-0" />
          <span className="text-xs font-semibold text-slate-200">Class Standing</span>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]">
          First Class
        </span>
      </div>
    </motion.div>
  );
};

export default UniversityGradingCard;
