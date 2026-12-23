import React from 'react';
import { Award, EyeOff, Lock, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { ApplicationStatus, Role, VerificationBadge } from '../types/portal';

export const GOG_LOGO_URL =
  'https://res.cloudinary.com/dtkim5oeu/image/upload/v1780975214/u1di73fib4mijgih0hu9.png';

export const GogLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-auto' }) => (
  <img
    src={GOG_LOGO_URL}
    alt="Geeks of Gurukul"
    className={`${className} object-contain shrink-0`}
  />
);

export const HipoBrandLockup: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="flex flex-col gap-2 w-full">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[22px] font-extrabold tracking-tight leading-none bg-gradient-to-r from-slate-900 via-emerald-700 to-teal-600 dark:from-white dark:via-emerald-300 dark:to-teal-300 bg-clip-text text-transparent">
            HIPO
          </span>
          <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 tracking-wide">
            Placement Suite
          </span>
        </div>
        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-50/90 dark:bg-[#131823] border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] font-medium text-slate-400 dark:text-slate-400 uppercase tracking-wider shrink-0">
            powered by
          </span>
          <GogLogo className="h-5 w-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3.5">
      <span className="text-2xl font-extrabold tracking-tight leading-none bg-gradient-to-r from-slate-900 via-emerald-700 to-teal-600 dark:from-white dark:via-emerald-300 dark:to-teal-300 bg-clip-text text-transparent">
        HIPO
      </span>
      <div className="h-5 w-px bg-slate-200 dark:bg-slate-800" />
      <div className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-50/90 dark:bg-[#131823] border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <span className="text-[10px] font-medium text-slate-400 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">
          powered by
        </span>
        <GogLogo className="h-6 w-auto" />
      </div>
    </div>
  );
};

export const CollegeLogoBadge: React.FC<{
  collegeCode: string;
  color?: string;
  logoUrl?: string;
  className?: string;
}> = ({ collegeCode, color = '#059669', logoUrl, className = 'w-14 h-10' }) => {
  if (logoUrl) {
    const sizedCls = className === 'w-9 h-9' || className === 'w-10 h-10' || className === 'w-11 h-11'
      ? 'w-16 h-11'
      : className;
    return (
      <div
        className={`${sizedCls} rounded-xl flex items-center justify-center border border-slate-200/90 dark:border-slate-700/70 bg-white px-2 py-1 shadow-xs overflow-hidden shrink-0`}
        title={collegeCode}
      >
        <img src={logoUrl} alt={collegeCode} className="w-full h-full object-contain" />
      </div>
    );
  }
  return (
    <div
      className={`${className} rounded-xl flex items-center justify-center border border-slate-200/90 dark:border-slate-700/70 bg-white dark:bg-[#141923] shadow-xs font-mono text-[11px] font-semibold tracking-tight text-slate-800 dark:text-slate-100 shrink-0`}
      style={{ borderTopWidth: '3px', borderTopColor: color }}
      title={collegeCode}
    >
      {collegeCode.slice(0, 5)}
    </div>
  );
};

export const VerificationBadgePill: React.FC<{ badge: VerificationBadge }> = ({ badge }) => {
  if (badge === 'gold') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FDE68A] text-[#78350F] border border-[#D97706] shadow-2xs dark:bg-[#42320B] dark:text-[#FDE68A] dark:border-[#D4AF37]">
        <Award className="w-3.5 h-3.5 text-[#B45309] dark:text-[#FBBF24]" strokeWidth={2.3} />
        Gold Verified
      </span>
    );
  }
  if (badge === 'silver') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E2E8F0] text-[#1E293B] border border-[#64748B] shadow-2xs dark:bg-slate-700 dark:text-slate-100 dark:border-slate-400">
        <ShieldCheck className="w-3.5 h-3.5 text-[#334155] dark:text-slate-200" strokeWidth={2.2} />
        Silver Verified
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200/90 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/30">
      <ShieldAlert className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" strokeWidth={2} />
      Unverified
    </span>
  );
};

export const MaskingStatusPill: React.FC<{ masked: boolean; label?: string }> = ({
  masked,
  label,
}) => {
  if (masked) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50/90 text-indigo-700 border border-indigo-200/80 dark:bg-indigo-500/12 dark:text-indigo-300 dark:border-indigo-500/30">
        <EyeOff className="w-3.5 h-3.5" strokeWidth={1.9} />
        {label || 'Partner Confidential'}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50/90 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-500/30">
      <Lock className="w-3.5 h-3.5" strokeWidth={1.9} />
      {label || 'Company Visible'}
    </span>
  );
};

export const ApplicationStatusPill: React.FC<{ status: ApplicationStatus }> = ({ status }) => {
  const styles: Record<ApplicationStatus, { pill: string; dot: string }> = {
    Registered: {
      pill: 'bg-sky-50 text-sky-700 border-sky-200/90 dark:bg-sky-500/12 dark:text-sky-300 dark:border-sky-500/30',
      dot: 'bg-sky-500',
    },
    'Screening Passed': {
      pill: 'bg-emerald-50 text-emerald-700 border-emerald-200/90 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-500/30',
      dot: 'bg-emerald-500',
    },
    'Screening Failed': {
      pill: 'bg-amber-50 text-amber-800 border-amber-200/90 dark:bg-amber-500/12 dark:text-amber-300 dark:border-amber-500/30',
      dot: 'bg-amber-500',
    },
    Shortlisted: {
      pill: 'bg-indigo-50 text-indigo-700 border-indigo-200/90 dark:bg-indigo-500/12 dark:text-indigo-300 dark:border-indigo-500/30',
      dot: 'bg-indigo-500',
    },
    Interviewing: {
      pill: 'bg-violet-50 text-violet-700 border-violet-200/90 dark:bg-violet-500/12 dark:text-violet-300 dark:border-violet-500/30',
      dot: 'bg-violet-500',
    },
    Offered: {
      pill: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-500/18 dark:text-emerald-200 dark:border-emerald-400/40',
      dot: 'bg-emerald-600 dark:bg-emerald-400',
    },
    'Removed by TPO': {
      pill: 'bg-rose-50 text-rose-700 border-rose-200/90 dark:bg-rose-500/12 dark:text-rose-300 dark:border-rose-500/30',
      dot: 'bg-rose-500',
    },
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status].pill}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${styles[status].dot}`} />
      {status}
    </span>
  );
};

export const RoleBadgePill: React.FC<{
  role: Role;
  subRole?: string;
  compact?: boolean;
}> = ({ role, subRole, compact = false }) => {
  const isOm = role === 'manager' && (subRole === 'OM' || subRole === 'Operation Manager');
  const colorMap: Record<string, string> = {
    admin:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/35',
    manager:
      'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/35',
    om: 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/35',
    tpo: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/35',
    student:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/35',
    company:
      'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/35',
  };

  const key = isOm ? 'om' : role;
  const label = isOm
    ? 'Operation Manager'
    : role === 'manager'
    ? 'Head of Institute'
    : subRole && !compact
    ? `${role.toUpperCase()} · ${subRole}`
    : role.toUpperCase();

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase border shrink-0 ${
        colorMap[key] || colorMap.manager
      }`}
    >
      {label}
    </span>
  );
};
