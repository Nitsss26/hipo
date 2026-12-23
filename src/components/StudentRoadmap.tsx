import React from 'react';
import { Check, Circle, XCircle } from 'lucide-react';
import type { ApplicationStatus } from '../types/portal';

const ROADMAP_STEPS = [
  { key: 'Registered', label: 'Registration' },
  { key: 'Screening Passed', label: 'Screening Test' },
  { key: 'Shortlisted', label: 'Shortlisted' },
  { key: 'Interviewing', label: 'Technical / HR' },
  { key: 'Offered', label: 'Offer' },
] as const;

function getStepIndex(status: ApplicationStatus): number {
  switch (status) {
    case 'Registered':
      return 0;
    case 'Screening Failed':
      return 1;
    case 'Screening Passed':
      return 1;
    case 'Shortlisted':
      return 2;
    case 'Interviewing':
      return 3;
    case 'Offered':
      return 4;
    case 'Removed by TPO':
      return -1;
  }
}

export const StudentRoadmapStepper: React.FC<{ status: ApplicationStatus }> = ({ status }) => {
  const currentIdx = getStepIndex(status);
  const isTerminalFail = status === 'Screening Failed' || status === 'Removed by TPO';

  return (
    <div className="w-full pt-2">
      <div className="flex items-center justify-between gap-1">
        {ROADMAP_STEPS.map((step, idx) => {
          const completed = !isTerminalFail && idx < currentIdx;
          const active = !isTerminalFail && idx === currentIdx;
          const failedHere =
            (status === 'Screening Failed' && idx === 1) ||
            (status === 'Removed by TPO' && idx === 0);

          return (
            <React.Fragment key={step.key}>
              <div className="flex flex-col items-center min-w-0 flex-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center border text-xs font-semibold transition-all ${
                    failedHere
                      ? 'bg-rose-50 border-rose-400 text-rose-600 dark:bg-rose-500/15 dark:border-rose-500 dark:text-rose-400'
                      : completed
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-600 dark:bg-emerald-500/15 dark:border-emerald-400 dark:text-emerald-400'
                      : active
                      ? 'bg-amber-50 border-amber-400 text-amber-700 ring-4 ring-amber-500/10 dark:bg-amber-500/15 dark:border-amber-400 dark:text-amber-300'
                      : 'bg-slate-50 border-slate-200 text-slate-400 dark:bg-[#131823] dark:border-slate-700 dark:text-slate-500'
                  }`}
                >
                  {failedHere ? (
                    <XCircle className="w-4 h-4" />
                  ) : completed ? (
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  ) : (
                    <Circle className="w-2.5 h-2.5 fill-current" />
                  )}
                </div>
                <span
                  className={`text-[11px] mt-1.5 text-center truncate max-w-full ${
                    failedHere
                      ? 'text-rose-600 dark:text-rose-300 font-semibold'
                      : completed || active
                      ? 'text-slate-800 dark:text-slate-200 font-semibold'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {idx < ROADMAP_STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 -mt-5 rounded-full transition-colors ${
                    !isTerminalFail && idx < currentIdx
                      ? 'bg-emerald-500 dark:bg-emerald-400/70'
                      : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
