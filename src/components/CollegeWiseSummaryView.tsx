import React, { useState } from 'react';
import { ArrowLeft, Building2, ExternalLink } from 'lucide-react';
import type {
  CompanyDrive,
  RemovalReasonCategory,
  StudentApplication,
  TpoProfile,
} from '../types/portal';
import { CollegeLogoBadge } from './Badges';
import { TpoDashboardView } from './RoleDashboards';

interface CollegeWiseSummaryViewProps {
  colleges: TpoProfile[];
  drives: CompanyDrive[];
  applications: StudentApplication[];
  onInspectDrive: (driveId: string) => void;
  onRemoveStudent: (
    applicationId: string,
    category: RemovalReasonCategory,
    reason: string
  ) => void;
  onEditTpoProfile: () => void;
  onSelectStudent: (app: StudentApplication) => void;
}

export const CollegeWiseSummaryView: React.FC<CollegeWiseSummaryViewProps> = ({
  colleges,
  drives,
  applications,
  onInspectDrive,
  onRemoveStudent,
  onEditTpoProfile,
  onSelectStudent,
}) => {
  const [selectedCollegeCode, setSelectedCollegeCode] = useState<string | null>(null);

  const selectedCollege = colleges.find((c) => c.collegeCode === selectedCollegeCode) || null;

  if (selectedCollege) {
    const collegeApps = applications.filter(
      (a) => a.collegeName === selectedCollege.collegeName
    );
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedCollegeCode(null)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-[#262E3D] bg-white dark:bg-[#10131A] hover:bg-slate-50 dark:hover:bg-[#141821] text-xs font-medium text-slate-800 dark:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Partnered Colleges
          </button>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            College Drill-Down · {selectedCollege.collegeCode}
          </span>
        </div>

        <TpoDashboardView
          tpoProfile={selectedCollege}
          drives={drives}
          applications={collegeApps}
          onInspectDrive={onInspectDrive}
          onRemoveStudent={onRemoveStudent}
          onEditTpoProfile={onEditTpoProfile}
          onSelectStudent={onSelectStudent}
        />
      </div>
    );
  }

  const totalInternship = applications.filter((a) => {
    const d = drives.find((x) => x.id === a.driveId);
    return (
      d &&
      (d.opening.jobType === 'Internship' || d.opening.jobType === 'Intern + PPO') &&
      (a.status === 'Offered' || a.status === 'Interviewing' || a.status === 'Shortlisted')
    );
  }).length;

  const totalFullTime = applications.filter((a) => {
    const d = drives.find((x) => x.id === a.driveId);
    return d && d.opening.jobType === 'Full-Time' && a.status === 'Offered';
  }).length;

  return (
    <div className="space-y-6">
      {/* Cross-College Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-gradient-to-br from-emerald-50/70 via-white to-white dark:from-emerald-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-emerald-200/70 dark:border-[#232938] border-t-4 border-t-emerald-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            Partnered Colleges
          </div>
          <div className="font-mono text-2xl font-bold text-slate-950 dark:text-white tabular-nums mt-1.5">
            {colleges.length}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Active TPO partnerships
          </div>
        </div>
        <div className="bg-gradient-to-br from-amber-50/70 via-white to-white dark:from-amber-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-amber-200/70 dark:border-[#232938] border-t-4 border-t-amber-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
            Total College Applications
          </div>
          <div className="font-mono text-2xl font-bold text-amber-700 dark:text-amber-300 tabular-nums mt-1.5">
            {applications.length}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Across all listed drives
          </div>
        </div>
        <div className="bg-gradient-to-br from-indigo-50/70 via-white to-white dark:from-indigo-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-indigo-200/70 dark:border-[#232938] border-t-4 border-t-indigo-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            Internship / PPO Pipeline
          </div>
          <div className="font-mono text-2xl font-bold text-indigo-700 dark:text-indigo-300 tabular-nums mt-1.5">
            {totalInternship}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Shortlisted or offered
          </div>
        </div>
        <div className="bg-gradient-to-br from-sky-50/70 via-white to-white dark:from-sky-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-sky-200/70 dark:border-[#232938] border-t-4 border-t-sky-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">
            Full-Time Placements
          </div>
          <div className="font-mono text-2xl font-bold text-sky-700 dark:text-sky-300 tabular-nums mt-1.5">
            {totalFullTime}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Confirmed full-time offers
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#232938] flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-emerald-600 dark:text-[#34D562]" /> College-Wise
              Placement Summary
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Compare participation, internship/full-time placements, and TPO actions across
              allotted colleges.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                <th className="py-3.5 px-4">College &amp; Logo</th>
                <th className="py-3.5 px-4">Mandatory TPO Officer</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Applied / Pending</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Internship / PPO</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Full-Time</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">Dashboard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#1E2433]">
              {colleges.map((col) => {
                const colApps = applications.filter((a) => a.collegeName === col.collegeName);
                const appliedDriveIds = new Set(colApps.map((a) => a.driveId));
                const appliedCount = drives.filter((d) => appliedDriveIds.has(d.id)).length;
                const notAppliedCount = drives.length - appliedCount;

                const internCount = colApps.filter((a) => {
                  const d = drives.find((x) => x.id === a.driveId);
                  return (
                    d &&
                    (d.opening.jobType === 'Internship' || d.opening.jobType === 'Intern + PPO') &&
                    (a.status === 'Offered' ||
                      a.status === 'Interviewing' ||
                      a.status === 'Shortlisted')
                  );
                }).length;

                const ftCount = colApps.filter((a) => {
                  const d = drives.find((x) => x.id === a.driveId);
                  return d && d.opening.jobType === 'Full-Time' && a.status === 'Offered';
                }).length;

                const removedCount = colApps.filter((a) => a.status === 'Removed by TPO').length;

                return (
                  <tr
                    key={col.collegeCode}
                    onClick={() => setSelectedCollegeCode(col.collegeCode)}
                    className="hover:bg-slate-50 dark:hover:bg-[#161B26] cursor-pointer transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3.5">
                        <CollegeLogoBadge
                          collegeCode={col.collegeCode}
                          color={col.collegeLogoColor}
                          logoUrl={col.logoUrl}
                          className="w-11 h-11"
                        />
                        <div>
                          <div className="font-bold text-slate-950 dark:text-white">
                            {col.collegeName}
                          </div>
                          <div className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
                            {col.collegeCode} · {col.city}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium text-slate-900 dark:text-white">
                        {col.tpoName}
                      </div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {col.email} · {removedCount > 0 ? `${removedCount} removed` : '0 removed'}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center font-mono whitespace-nowrap">
                      <span className="font-semibold text-emerald-600 dark:text-[#34D562]">
                        {appliedCount}
                      </span>
                      <span className="text-slate-400 dark:text-slate-500">
                        {' '}
                        / {notAppliedCount}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center font-mono font-semibold text-amber-600 dark:text-amber-300">
                      {internCount}
                    </td>
                    <td className="py-4 px-4 text-center font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {ftCount}
                    </td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCollegeCode(col.collegeCode);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/35 hover:bg-amber-100 dark:hover:bg-amber-500/20 text-xs font-medium cursor-pointer"
                      >
                        Open Dashboard <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
