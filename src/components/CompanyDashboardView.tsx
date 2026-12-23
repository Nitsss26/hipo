import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Plus,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import type {
  ApplicationStatus,
  CompanyDrive,
  StudentApplication,
  TpoProfile,
} from '../types/portal';
import { ApplicationStatusPill, CollegeLogoBadge, VerificationBadgePill } from './Badges';
import { formatDateShort } from '../utils/visibility';

interface CompanyDashboardViewProps {
  recruiterName: string;
  recruiterEmail: string;
  myDrives: CompanyDrive[];
  colleges: TpoProfile[];
  applications: StudentApplication[];
  existingTotalDrives: number;
  onCreateDrive: (drive: CompanyDrive) => void;
  onInspectDrive: (driveId: string) => void;
  onUpdateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
}

export const CompanyDashboardView: React.FC<CompanyDashboardViewProps> = ({
  recruiterName,
  recruiterEmail,
  myDrives,
  colleges,
  applications,
  existingTotalDrives,
  onCreateDrive,
  onInspectDrive,
  onUpdateApplicationStatus,
}) => {
  const baseDrive = myDrives[0];
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [collegeFilter, setCollegeFilter] = useState<string>('all');

  // Verification documents upload state
  const [docs, setDocs] = useState<Record<string, string>>({
    cinDoc: 'MCA_CIN_Certificate.pdf',
    gstDoc: 'GSTIN_Registration.pdf',
    hrDoc: 'Official_HR_Domain_Letter.pdf',
    officeDoc: 'Office_Lease_Verification.pdf',
  });
  const [docSavedMsg, setDocSavedMsg] = useState('');

  // Create new opportunity form
  const [roleTitle, setRoleTitle] = useState('');
  const [ctcTotalLpa, setCtcTotalLpa] = useState(14);
  const [ctcBaseLpa, setCtcBaseLpa] = useState(11.5);
  const [jobType, setJobType] = useState<'Full-Time' | 'Intern + PPO' | 'Internship'>('Intern + PPO');
  const [workMode, setWorkMode] = useState<'On-site' | 'Hybrid' | 'Remote'>('Hybrid');
  const [openPositions, setOpenPositions] = useState(10);
  const [minCgpa, setMinCgpa] = useState(7.0);
  const [branchesText, setBranchesText] = useState('CSE, IT, ECE');
  const [deadline, setDeadline] = useState('2026-12-30');
  const [driveDate, setDriveDate] = useState('2027-01-10');
  const [rounds, setRounds] = useState<string[]>([
    'Proctored Screening Test',
    'Technical Interview',
    'HR Discussion',
  ]);
  const [newRound, setNewRound] = useState('');

  const myDriveIds = new Set(myDrives.map((d) => d.id));
  const myApplicants = applications.filter((a) => myDriveIds.has(a.driveId));
  const filteredApplicants =
    collegeFilter === 'all'
      ? myApplicants
      : myApplicants.filter((a) => a.collegeName === collegeFilter);

  const collegeBreakdown = colleges
    .map((c) => {
      const list = myApplicants.filter((a) => a.collegeName === c.collegeName);
      return { college: c, count: list.length, offered: list.filter((a) => a.status === 'Offered').length };
    })
    .filter((x) => x.count > 0);

  const handleDocUpload = (key: string, file?: File | null) => {
    if (!file) return;
    setDocs((prev) => ({ ...prev, [key]: file.name }));
    setDocSavedMsg(`Uploaded ${file.name} for Admin verification.`);
    setTimeout(() => setDocSavedMsg(''), 3000);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleTitle.trim()) return;
    const driveNum = 401 + existingTotalDrives;
    const brandName = baseDrive?.company.brandName || 'Partner Employer';
    const sector = baseDrive?.company.sector || 'Technology';

    const newDrive: CompanyDrive = {
      id: `drv-${driveNum}`,
      maskedAlias: `${sector} Partner #GOG-${driveNum}`,
      maskLevel: 0,
      visibleToManager: false,
      visibleToOm: false,
      isDisplayedToTpo: false,
      revealOnStudentRegistration: true,
      approvalStatus: 'Pending',
      tpoApproved: false,
      submittedByRole: 'company',
      createdAt: new Date().toISOString(),
      company: baseDrive?.company || {
        legalName: `${brandName} Pvt. Ltd.`,
        brandName,
        sector,
        website: '',
        companySize: '200–500 employees',
        hqCity: 'Bengaluru',
        about: `${brandName} campus hiring drive.`,
      },
      verification: baseDrive?.verification || {
        cin: 'Pending Admin Audit',
        gst: 'Pending Admin Audit',
        employeeCount: '250',
        employeeSource: 'LinkedIn',
        hrEmail: recruiterEmail,
        yearsOfEstablishment: 5,
        realOfficeLocation: 'Verified Office',
        checks: {
          cinVerified: true,
          gstVerified: true,
          employeeCountVerified: true,
          hrDomainVerified: true,
          establishmentVerified: true,
          officeLocationVerified: true,
        },
        score: 100,
        badge: 'gold',
        lastAuditedBy: 'Pending Admin Rollout',
        auditNotes: 'Recruiter-created opportunity awaiting Admin approval.',
      },
      poc: {
        name: recruiterName,
        designation: 'Campus Recruiter',
        phone: baseDrive?.poc.phone || '+91 98000 00000',
        email: recruiterEmail,
      },
      opening: {
        driveCode: `GOG-DRV-${driveNum}`,
        roleTitle: roleTitle.trim(),
        department: 'Engineering',
        ctcTotalLpa: Number(ctcTotalLpa),
        ctcBaseLpa: Number(ctcBaseLpa),
        jobType,
        workMode,
        locations: baseDrive?.opening.locations || ['Bengaluru'],
        openPositions: Number(openPositions),
        minCgpa: Number(minCgpa),
        allowedBranches: branchesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        maxBacklogs: 0,
        graduationYear: 2026,
        requiredSkills: ['Problem Solving', 'Core CS'],
        rounds: rounds.length > 0 ? rounds : ['Proctored Screening Test', 'Technical Interview'],
        registrationDeadline: deadline,
        driveDate,
        status: 'Upcoming',
      },
    };

    onCreateDrive(newDrive);
    setRoleTitle('');
    setShowCreateForm(false);
  };

  const inputCls =
    'w-full bg-white dark:bg-[#0B0F17] text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm';

  return (
    <div className="space-y-6">
      {/* Recruiter Header + Create Drive CTA */}
      <div className="bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30 text-teal-700 dark:text-teal-300 flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                {baseDrive?.company.brandName || 'Recruiter Workspace'}
              </h2>
              {baseDrive && <VerificationBadgePill badge={baseDrive.verification.badge} />}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Recruiter: <strong className="text-slate-800 dark:text-slate-200">{recruiterName}</strong> ({recruiterEmail}) · Opportunities go live after Admin approval
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowCreateForm((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" /> {showCreateForm ? 'Close Drive Form' : 'Create Opportunity / Drive'}
        </button>
      </div>

      {/* Create Opportunity Form (CTC, Job Type & Arrow-Wise Workflow) */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateSubmit}
          className="bg-white dark:bg-[#111622] border border-emerald-200 dark:border-emerald-500/40 rounded-2xl p-6 space-y-4 shadow-xs"
        >
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Create New Campus Opportunity (Submitted to Admin for Rollout)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Role / Opportunity Title *
              </label>
              <input
                required
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="e.g., Backend Engineer — Intern + PPO"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Opportunity Type
              </label>
              <select
                value={jobType}
                onChange={(e) =>
                  setJobType(e.target.value as 'Full-Time' | 'Intern + PPO' | 'Internship')
                }
                className={inputCls}
              >
                <option>Intern + PPO</option>
                <option>Full-Time</option>
                <option>Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Total CTC (LPA) *
              </label>
              <input
                type="number"
                step="0.5"
                value={ctcTotalLpa}
                onChange={(e) => setCtcTotalLpa(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Fixed Base (LPA) *
              </label>
              <input
                type="number"
                step="0.5"
                value={ctcBaseLpa}
                onChange={(e) => setCtcBaseLpa(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Work Mode
              </label>
              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value as 'On-site' | 'Hybrid' | 'Remote')}
                className={inputCls}
              >
                <option>Hybrid</option>
                <option>On-site</option>
                <option>Remote</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Min CGPA
              </label>
              <input
                type="number"
                step="0.1"
                max={10}
                value={minCgpa}
                onChange={(e) => setMinCgpa(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Open Positions
              </label>
              <input
                type="number"
                min={1}
                value={openPositions}
                onChange={(e) => setOpenPositions(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Allowed Branches
              </label>
              <input
                value={branchesText}
                onChange={(e) => setBranchesText(e.target.value)}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Registration Deadline
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Drive Date
              </label>
              <input
                type="date"
                value={driveDate}
                onChange={(e) => setDriveDate(e.target.value)}
                className={`${inputCls} font-mono`}
              />
            </div>
          </div>

          {/* Hiring Workflow Builder */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Hiring Workflow Rounds
            </label>
            <div className="flex gap-2">
              <input
                value={newRound}
                onChange={(e) => setNewRound(e.target.value)}
                placeholder="Add hiring stage (e.g., System Design Round)"
                className={`${inputCls} flex-1`}
              />
              <button
                type="button"
                onClick={() => {
                  if (!newRound.trim()) return;
                  setRounds((prev) => [...prev, newRound.trim()]);
                  setNewRound('');
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                + Add Stage
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800">
              {rounds.map((r, idx) => (
                <React.Fragment key={`${r}-${idx}`}>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium">
                    <strong className="text-emerald-700 dark:text-emerald-400">{idx + 1}.</strong> {r}
                    {rounds.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setRounds((prev) => prev.filter((_, i) => i !== idx))}
                        className="text-slate-400 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                  {idx < rounds.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-slate-400" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              Submit Drive for Admin Approval
            </button>
          </div>
        </form>
      )}

      {/* Company Verification Documents Upload */}
      <div className="bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Company Verification Documents
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Upload corporate verification documents for Admin Gold/Silver badge audit.
            </p>
          </div>
          {docSavedMsg && (
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              {docSavedMsg}
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {(
            [
              { key: 'cinDoc', label: 'CIN Certificate' },
              { key: 'gstDoc', label: 'GSTIN Registration' },
              { key: 'hrDoc', label: 'Official HR Domain Proof' },
              { key: 'officeDoc', label: 'Office Address Proof' },
            ] as const
          ).map((d) => (
            <label
              key={d.key}
              className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0B0F17] hover:border-emerald-500 cursor-pointer space-y-1.5"
            >
              <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                <span>{d.label}</span>
                <Upload className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300 truncate flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 shrink-0" /> {docs[d.key]}
              </div>
              <input
                type="file"
                accept=".pdf,image/*"
                className="hidden"
                onChange={(e) => handleDocUpload(d.key, e.target.files?.[0])}
              />
            </label>
          ))}
        </div>
      </div>

      {/* My Company Drives */}
      <div className="bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Your Published &amp; Pending Drives ({myDrives.length})
          </h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {myDrives.map((d) => (
            <div
              key={d.id}
              onClick={() => onInspectDrive(d.id)}
              className="p-5 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 cursor-pointer"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    {d.opening.driveCode}
                  </span>
                  <span className="font-bold text-slate-950 dark:text-white">{d.opening.roleTitle}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                      d.approvalStatus === 'Pending'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {d.approvalStatus === 'Pending' ? 'Pending Admin Approval' : 'Approved & Live'}
                  </span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  ₹{d.opening.ctcTotalLpa} LPA · {d.opening.jobType} · Deadline{' '}
                  {formatDateShort(d.opening.registrationDeadline)}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onInspectDrive(d.id);
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Inspect Drive &amp; Tests
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* College-Wise Applicants Breakdown */}
      <div className="bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-600" />
              College-Wise Applicants ({filteredApplicants.length})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Filter candidates by partnered college and update shortlisting status.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCollegeFilter('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                collegeFilter === 'all'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              All Colleges ({myApplicants.length})
            </button>
            {collegeBreakdown.map(({ college, count }) => (
              <button
                key={college.collegeCode}
                onClick={() => setCollegeFilter(college.collegeName)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                  collegeFilter === college.collegeName
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {college.collegeCode} ({count})
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">College</th>
                <th className="py-3 px-4">Branch &amp; CGPA</th>
                <th className="py-3 px-4">Test Score</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Update Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredApplicants.map((app) => {
                const colInfo = colleges.find((c) => c.collegeName === app.collegeName);
                return (
                  <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-950 dark:text-white">{app.studentName}</div>
                      <div className="font-mono text-xs text-slate-500">{app.rollNo}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <CollegeLogoBadge
                          collegeCode={colInfo?.collegeCode || 'CLG'}
                          color={colInfo?.collegeLogoColor}
                          logoUrl={colInfo?.logoUrl}
                          className="w-11 h-8"
                        />
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {colInfo?.collegeCode || app.collegeName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs">
                      {app.branch} · {app.cgpa} CGPA
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs font-semibold">
                      {app.screeningScore !== undefined ? `${app.screeningScore}%` : '—'}
                    </td>
                    <td className="py-3.5 px-4">
                      <ApplicationStatusPill status={app.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {app.status === 'Removed by TPO' ? (
                        <span className="text-xs text-slate-400">Locked (TPO Removed)</span>
                      ) : (
                        <select
                          value={app.status}
                          onChange={(e) =>
                            onUpdateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                          }
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs"
                        >
                          <option value="Registered">Registered</option>
                          <option value="Screening Passed">Screening Passed</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Interviewing">Interviewing</option>
                          <option value="Offered">Offered</option>
                        </select>
                      )}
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
