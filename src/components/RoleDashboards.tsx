import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  EyeOff,
  FileText,
  GraduationCap,
  Lock,
  Save,
  ShieldCheck,
  Upload,
  UserMinus,
  Video,
  X,
} from 'lucide-react';
import type {
  CompanyDrive,
  RemovalReasonCategory,
  ScreeningTest,
  StudentApplication,
  StudentProfile,
  TpoProfile,
} from '../types/portal';
import { StudentRoadmapStepper } from './StudentRoadmap';
import { formatDateShort, getDisplayCompanyName, isCompanyNameVisible } from '../utils/visibility';
import {
  ApplicationStatusPill,
  CollegeLogoBadge,
  GogLogo,
  MaskingStatusPill,
  VerificationBadgePill,
} from './Badges';

interface TpoDashboardProps {
  tpoProfile: TpoProfile;
  drives: CompanyDrive[];
  applications: StudentApplication[];
  screeningTests?: ScreeningTest[];
  onInspectDrive: (driveId: string) => void;
  onVerifyDriveForStudents?: (driveId: string) => void;
  onRemoveStudent: (
    applicationId: string,
    category: RemovalReasonCategory,
    reason: string
  ) => void;
  onEditTpoProfile: () => void;
  onSelectStudent: (app: StudentApplication) => void;
}

const REMOVAL_CATEGORIES: RemovalReasonCategory[] = [
  'Already Placed (Dream Offer)',
  'Academic / Attendance Hold',
  'Disciplinary Action',
  'Eligibility Mismatch',
  'Student Withdrew',
];

export const TpoDashboardView: React.FC<TpoDashboardProps> = ({
  tpoProfile,
  drives,
  applications,
  screeningTests = [],
  onInspectDrive,
  onVerifyDriveForStudents,
  onRemoveStudent,
  onEditTpoProfile,
  onSelectStudent,
}) => {
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [reasonCategory, setReasonCategory] = useState<RemovalReasonCategory>(
    'Already Placed (Dream Offer)'
  );
  const [reasonText, setReasonText] = useState('');

  const appliedDriveIds = new Set(applications.map((a) => a.driveId));
  const appliedCompaniesCount = drives.filter((d) => appliedDriveIds.has(d.id)).length;
  const notAppliedCompaniesCount = drives.length - appliedCompaniesCount;

  const internshipPlacedCount = applications.filter((a) => {
    const d = drives.find((x) => x.id === a.driveId);
    return (
      d &&
      (d.opening.jobType === 'Internship' || d.opening.jobType === 'Intern + PPO') &&
      (a.status === 'Offered' || a.status === 'Interviewing' || a.status === 'Shortlisted')
    );
  }).length;

  const fullTimePlacedCount = applications.filter((a) => {
    const d = drives.find((x) => x.id === a.driveId);
    return d && d.opening.jobType === 'Full-Time' && a.status === 'Offered';
  }).length;

  return (
    <div className="space-y-6">
      {/* Co-branded TPO Header Card */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5 pr-4 border-r border-slate-200 dark:border-[#232938]">
            <GogLogo className="h-8 w-auto" />
            <span className="text-slate-400 font-semibold">×</span>
            <CollegeLogoBadge
              collegeCode={tpoProfile.collegeCode}
              color={tpoProfile.collegeLogoColor}
              logoUrl={tpoProfile.logoUrl}
              className="w-11 h-11"
            />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{tpoProfile.tpoName}</h2>
              <span className="px-2 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 rounded">
                Verified TPO
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {tpoProfile.designation} · {tpoProfile.collegeName} ({tpoProfile.city})
            </p>
          </div>
        </div>
        <button
          onClick={onEditTpoProfile}
          className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-[#262E3D] bg-slate-50 dark:bg-[#141821] hover:bg-slate-100 dark:hover:bg-[#1B202C] text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer"
        >
          Edit TPO &amp; College Logo
        </button>
      </div>

      {/* TPO 4-Metric Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-sky-50/70 via-white to-white dark:from-sky-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-sky-200/70 dark:border-[#232938] border-t-4 border-t-sky-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">Companies Applied</div>
          <div className="font-mono text-2xl font-bold text-slate-950 dark:text-white tabular-nums mt-1.5">
            {appliedCompaniesCount} <span className="text-sm font-normal text-slate-500">/ {drives.length}</span>
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Drives with college participation</div>
        </div>
        <div className="bg-gradient-to-br from-rose-50/70 via-white to-white dark:from-rose-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-rose-200/70 dark:border-[#232938] border-t-4 border-t-rose-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-rose-800 dark:text-rose-300">Companies Not Applied</div>
          <div className="font-mono text-2xl font-bold text-rose-700 dark:text-rose-300 tabular-nums mt-1.5">
            {notAppliedCompaniesCount}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Pending student nominations
          </div>
        </div>
        <div className="bg-gradient-to-br from-indigo-50/70 via-white to-white dark:from-indigo-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-indigo-200/70 dark:border-[#232938] border-t-4 border-t-indigo-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">Internship / PPO Pipeline</div>
          <div className="font-mono text-2xl font-bold text-indigo-700 dark:text-indigo-300 tabular-nums mt-1.5">
            {internshipPlacedCount}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Students shortlisted / offered</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-50/70 via-white to-white dark:from-emerald-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-emerald-200/70 dark:border-[#232938] border-t-4 border-t-emerald-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Full-Time Placements</div>
          <div className="font-mono text-2xl font-bold text-emerald-700 dark:text-[#34D562] tabular-nums mt-1.5">
            {fullTimePlacedCount}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Confirmed full-time offers</div>
        </div>
      </div>

      {/* Masked & Revealed Companies Table for TPO */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#232938] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Listed Companies &amp; Participation Status
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Masked companies remain confidential until Admin reveals them or a student registers.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-amber-700 dark:text-[#F3D27A] bg-amber-50 dark:bg-[#D4AF37]/10 border border-amber-200 dark:border-[#D4AF37]/30 px-2.5 py-1 rounded-md">
            <Lock className="w-3.5 h-3.5" /> Controlled Visibility
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                <th className="py-3 px-4">Drive ID</th>
                <th className="py-3 px-4">Company (Masked / Revealed)</th>
                <th className="py-3 px-4">Role &amp; Type</th>
                <th className="py-3 px-4">CTC</th>
                <th className="py-3 px-4">Verification</th>
                <th className="py-3 px-4">College Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#1E2433]">
              {drives.map((d) => {
                const vis = isCompanyNameVisible(d, 'tpo', applications, '');
                const displayName = getDisplayCompanyName(d, 'tpo', applications, '');
                const count = applications.filter((a) => a.driveId === d.id).length;
                const applied = count > 0;

                return (
                  <tr
                    key={d.id}
                    onClick={() => onInspectDrive(d.id)}
                    className="hover:bg-slate-50 dark:hover:bg-[#161B26] cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {d.opening.driveCode}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900 dark:text-white">{displayName}</span>
                        <MaskingStatusPill masked={!vis.visible} />
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300">
                      {d.opening.roleTitle}{' '}
                      <span className="text-xs text-slate-500">({d.opening.jobType})</span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      ₹{d.opening.ctcTotalLpa} LPA
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <VerificationBadgePill badge={d.verification.badge} />
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {applied ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30">
                          Applied ({count} students)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/30">
                          Not Applied
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                      {onVerifyDriveForStudents && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onVerifyDriveForStudents(d.id);
                          }}
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                            d.tpoApproved
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30'
                              : 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30'
                          }`}
                        >
                          {d.tpoApproved ? 'Released to Students' : 'Verify & Release'}
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onInspectDrive(d.id);
                        }}
                        className="px-3 py-1 rounded-md text-xs font-medium border border-slate-300 dark:border-[#262E3D] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1B202C] cursor-pointer"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* TPO Student Control Table */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#232938]">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Student Status &amp; TPO Removal Control
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Full transparency on every student application. Removing a student requires a mandatory
            reason logged under {tpoProfile.tpoName}.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Score</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">TPO Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#1E2433]">
              {applications.map((app) => {
                const drive = drives.find((d) => d.id === app.driveId);
                const compName = drive ? getDisplayCompanyName(drive, 'tpo', applications, '') : '';
                return (
                  <tr
                    key={app.id}
                    onClick={() => onSelectStudent(app)}
                    className="hover:bg-slate-50 dark:hover:bg-[#161B26] cursor-pointer"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-900 dark:text-white">{app.studentName}</div>
                      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {app.rollNo} · {app.branch}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200">{compName}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-700 dark:text-slate-300">
                      {(() => {
                        const driveTest = screeningTests.find((t) => t.driveId === app.driveId);
                        if (app.screeningScore === undefined) return '—';
                        if (!driveTest?.scoresPublished) {
                          return (
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                              Pending Release
                            </span>
                          );
                        }
                        return `${app.screeningScore}%`;
                      })()}
                    </td>
                    <td className="py-3.5 px-4">
                      <ApplicationStatusPill status={app.status} />
                      {app.removedByTpo && (
                        <div className="text-xs text-rose-600 dark:text-rose-300 mt-1 max-w-xs">
                          Reason: {app.removedByTpo.reason}
                        </div>
                      )}
                    </td>
                    <td
                      className="py-3.5 px-4 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {app.status === 'Removed by TPO' ? (
                        <span className="text-xs text-slate-500">Removed</span>
                      ) : removingId === app.id ? (
                        <div className="flex flex-col items-end gap-1.5">
                          <div className="flex items-center gap-1.5">
                            <select
                              value={reasonCategory}
                              onChange={(e) =>
                                setReasonCategory(e.target.value as RemovalReasonCategory)
                              }
                              className="bg-white dark:bg-[#090B10] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-[#262E3D] rounded-lg px-2.5 py-1.5 text-xs"
                            >
                              {REMOVAL_CATEGORIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                            <input
                              value={reasonText}
                              onChange={(e) => setReasonText(e.target.value)}
                              placeholder="Mandatory reason..."
                              className="bg-white dark:bg-[#090B10] text-slate-900 dark:text-white border border-slate-300 dark:border-[#262E3D] rounded-lg px-2.5 py-1.5 text-xs w-44"
                            />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              disabled={!reasonText.trim()}
                              onClick={() => {
                                onRemoveStudent(app.id, reasonCategory, reasonText.trim());
                                setRemovingId(null);
                                setReasonText('');
                              }}
                              className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium disabled:opacity-40 cursor-pointer"
                            >
                              Confirm Removal
                            </button>
                            <button
                              onClick={() => {
                                setRemovingId(null);
                                setReasonText('');
                              }}
                              className="px-3 py-1 rounded-lg border border-slate-300 dark:border-[#262E3D] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setRemovingId(app.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-xs font-medium cursor-pointer"
                        >
                          <UserMinus className="w-3.5 h-3.5" /> Remove
                        </button>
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

interface StudentDashboardProps {
  student: StudentProfile;
  drives: CompanyDrive[];
  applications: StudentApplication[];
  screeningTests: ScreeningTest[];
  onRegisterDrive: (driveId: string, profileSnapshot?: StudentProfile) => void;
  onUpdateStudentProfile?: (updated: StudentProfile) => void;
  onInspectDrive: (driveId: string) => void;
  onOpenTestRunner: (testId: string, driveId: string) => void;
}

export const StudentDashboardView: React.FC<StudentDashboardProps> = ({
  student,
  drives,
  applications,
  screeningTests,
  onRegisterDrive,
  onUpdateStudentProfile,
  onInspectDrive,
  onOpenTestRunner,
}) => {
  const [profileForm, setProfileForm] = useState<StudentProfile>(student);
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [profileSavedMsg, setProfileSavedMsg] = useState('');
  const [confirmDriveId, setConfirmDriveId] = useState<string | null>(null);

  const visibleDrives = drives.filter(
    (d) => d.approvalStatus !== 'Pending' && d.approvalStatus !== 'Rejected' && d.tpoApproved !== false
  );
  const myApps = applications.filter((a) => a.studentId === student.id);
  const myDriveIds = new Set(myApps.map((a) => a.driveId));
  const availableDrives = visibleDrives.filter((d) => !myDriveIds.has(d.id));

  const eligibleCount = visibleDrives.filter(
    (d) =>
      profileForm.cgpa >= d.opening.minCgpa &&
      profileForm.backlogs <= d.opening.maxBacklogs &&
      d.opening.allowedBranches.includes(profileForm.branch)
  ).length;

  const passedTests = myApps.filter((a) => a.status === 'Screening Passed').length;
  const offersOrShortlists = myApps.filter(
    (a) => a.status === 'Offered' || a.status === 'Shortlisted' || a.status === 'Interviewing'
  ).length;

  const todayIso = new Date().toISOString().slice(0, 10);
  const tomorrowIso = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const upcomingSchedule = screeningTests.map((t) => {
    const drive = drives.find((d) => d.id === t.driveId);
    const registered = myApps.some((a) => a.driveId === t.driveId);
    const dateStr = t.scheduledDate || drive?.opening.driveDate || todayIso;
    const dayTag =
      dateStr === todayIso ? 'Today' : dateStr === tomorrowIso ? 'Tomorrow' : formatDateShort(dateStr);
    return { test: t, drive, registered, dayTag, dateStr };
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const docsCount = [
      profileForm.passportPhotoName,
      profileForm.marksheet10Name,
      profileForm.marksheet12Name,
      profileForm.lastSemResultName,
    ].filter(Boolean).length;
    const completeness = Math.min(100, 60 + docsCount * 10);
    const updated: StudentProfile = {
      ...profileForm,
      backlogs: profileForm.hasActiveBacklogs ? Math.max(1, profileForm.backlogs) : 0,
      profileCompleteness: completeness,
    };
    setProfileForm(updated);
    if (onUpdateStudentProfile) onUpdateStudentProfile(updated);
    setProfileSavedMsg('Master Registration Profile & Documents saved for all upcoming drives.');
    setTimeout(() => setProfileSavedMsg(''), 3500);
    setShowProfileEditor(false);
  };

  const handleDocUpload = (
    field: 'passportPhotoName' | 'marksheet10Name' | 'marksheet12Name' | 'lastSemResultName',
    file?: File | null
  ) => {
    if (!file) return;
    if (field === 'passportPhotoName') {
      const reader = new FileReader();
      reader.onload = () => {
        setProfileForm((prev) => ({
          ...prev,
          passportPhotoName: file.name,
          passportPhotoUrl: typeof reader.result === 'string' ? reader.result : prev.passportPhotoUrl,
        }));
      };
      reader.readAsDataURL(file);
      return;
    }
    setProfileForm((prev) => ({ ...prev, [field]: file.name }));
  };

  const confirmDrive = drives.find((d) => d.id === confirmDriveId) || null;

  return (
    <div className="space-y-6">
      {/* Student Profile Strip */}
      <div className="bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {profileForm.passportPhotoUrl ? (
              <img
                src={profileForm.passportPhotoUrl}
                alt={profileForm.name}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {profileForm.name}
                </h2>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                    profileForm.backlogVerifiedByTpo
                      ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                      : 'bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                  }`}
                >
                  <ShieldCheck className="w-3 h-3" />
                  {profileForm.backlogVerifiedByTpo
                    ? `Backlogs Verified by TPO (${profileForm.backlogs})`
                    : `Backlogs Pending TPO Check (${profileForm.backlogs})`}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                <span className="font-mono text-slate-700 dark:text-slate-300">{profileForm.rollNo}</span> ·{' '}
                Sem {profileForm.semester} · {profileForm.branch} · CGPA{' '}
                <span className="font-mono text-slate-900 dark:text-white font-semibold">
                  {profileForm.cgpa}
                </span>{' '}
                · Father: {profileForm.fatherName} · {profileForm.collegeName}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Saved Registration Profile:{' '}
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  {profileForm.profileCompleteness}%
                </span>
              </div>
              <div className="w-36 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-emerald-600 dark:bg-emerald-400"
                  style={{ width: `${profileForm.profileCompleteness}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowProfileEditor((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D111A] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-white cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {showProfileEditor ? 'Close Profile Editor' : 'Saved Profile & Documents'}
            </button>
          </div>
        </div>

        {profileSavedMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-xs font-medium text-emerald-800 dark:text-emerald-300">
            {profileSavedMsg}
          </div>
        )}

        {/* Saved One-Time Master Profile & Academic Documents Form */}
        {showProfileEditor && (
          <form
            onSubmit={handleSaveProfile}
            className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-4"
          >
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Fill once &amp; save — automatically reused for every company drive registration.
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Student Full Name *
                </label>
                <input
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Father&apos;s Name *
                </label>
                <input
                  required
                  value={profileForm.fatherName}
                  onChange={(e) => setProfileForm({ ...profileForm, fatherName: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Current Semester *
                </label>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={profileForm.semester}
                  onChange={(e) => setProfileForm({ ...profileForm, semester: Number(e.target.value) })}
                  className="w-full bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Current CGPA *
                </label>
                <input
                  type="number"
                  step="0.01"
                  max={10}
                  value={profileForm.cgpa}
                  onChange={(e) => setProfileForm({ ...profileForm, cgpa: Number(e.target.value) })}
                  className="w-full bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Active Backlogs?
                </label>
                <select
                  value={profileForm.hasActiveBacklogs ? 'yes' : 'no'}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      hasActiveBacklogs: e.target.value === 'yes',
                      backlogs: e.target.value === 'yes' ? Math.max(1, profileForm.backlogs) : 0,
                      backlogVerifiedByTpo: false,
                    })
                  }
                  className="w-full bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm"
                >
                  <option value="no">No Active Backlogs</option>
                  <option value="yes">Yes — Has Active Backlogs</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  If Yes, How Many? (TPO Verified)
                </label>
                <input
                  type="number"
                  min={0}
                  disabled={!profileForm.hasActiveBacklogs}
                  value={profileForm.backlogs}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      backlogs: Number(e.target.value),
                      backlogVerifiedByTpo: false,
                    })
                  }
                  className="w-full bg-slate-50 dark:bg-[#0B0F17] disabled:opacity-50 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm font-mono"
                />
              </div>
            </div>

            {/* Required Document Uploads */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {(
                [
                  { key: 'passportPhotoName', label: 'Passport-Size Photo' },
                  { key: 'marksheet10Name', label: '10th Marksheet' },
                  { key: 'marksheet12Name', label: '12th Marksheet' },
                  { key: 'lastSemResultName', label: 'Last Semester Result' },
                ] as const
              ).map((doc) => (
                <label
                  key={doc.key}
                  className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0B0F17] hover:border-emerald-500 cursor-pointer space-y-1.5"
                >
                  <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                    <span>{doc.label}</span>
                    <Upload className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {profileForm[doc.key] || 'Click to upload file...'}
                  </div>
                  <input
                    type="file"
                    accept={doc.key === 'passportPhotoName' ? 'image/*' : '.pdf,image/*'}
                    className="hidden"
                    onChange={(e) => handleDocUpload(doc.key, e.target.files?.[0])}
                  />
                </label>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Profile &amp; Documents
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Upcoming Proctored Tests & Today/Tomorrow Company Process Schedule */}
      {upcomingSchedule.length > 0 && (
        <div className="bg-white dark:bg-[#111622] border border-amber-200/90 dark:border-amber-500/30 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              Upcoming Proctored Assessments &amp; Drive Schedule
            </h3>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
              <Video className="w-3 h-3" /> Proctored Mode Active
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {upcomingSchedule.map(({ test, drive, registered, dayTag }) => (
              <div
                key={test.id}
                className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#0B0F17] border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        dayTag === 'Today'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                          : dayTag === 'Tomorrow'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                          : 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300'
                      }`}
                    >
                      {dayTag} · {test.scheduledTime || '11:00 AM IST'}
                    </span>
                    {test.isProctored && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                        <Clock className="w-3 h-3" /> {test.proctoringMode || 'Proctored'}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {test.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {drive ? (registered ? drive.company.brandName : drive.maskedAlias) : test.driveId} ·{' '}
                    {test.durationMinutes} mins
                  </div>
                </div>
                {registered && drive ? (
                  <button
                    onClick={() => onOpenTestRunner(test.id, drive.id)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer shrink-0"
                  >
                    Start Proctored Test
                  </button>
                ) : drive ? (
                  <button
                    onClick={() => setConfirmDriveId(drive.id)}
                    className="px-3.5 py-2 rounded-xl border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-semibold cursor-pointer shrink-0"
                  >
                    Register to Unlock
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1-Click Company Registration Confirmation Modal (Uses Saved Profile & Documents) */}
      {confirmDrive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs p-4">
          <div className="animate-modal-in bg-white dark:bg-[#111622] w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-[#0D111A]">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Confirm Drive Registration
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {confirmDrive.opening.driveCode} · {confirmDrive.opening.roleTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmDriveId(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-500">Student Name</span>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{profileForm.name}</div>
                </div>
                <div>
                  <span className="text-slate-500">Father&apos;s Name</span>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{profileForm.fatherName}</div>
                </div>
                <div>
                  <span className="text-slate-500">Semester &amp; CGPA</span>
                  <div className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5">
                    Sem {profileForm.semester} · {profileForm.cgpa} CGPA
                  </div>
                </div>
                <div>
                  <span className="text-slate-500">Active Backlogs</span>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
                    {profileForm.hasActiveBacklogs ? `Yes (${profileForm.backlogs})` : 'None (0)'}{' '}
                    {profileForm.backlogVerifiedByTpo ? '· TPO Verified' : '· Pending TPO'}
                  </div>
                </div>
              </div>
              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <div className="font-semibold text-slate-800 dark:text-slate-200">Attached Saved Documents:</div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    profileForm.passportPhotoName,
                    profileForm.marksheet10Name,
                    profileForm.marksheet12Name,
                    profileForm.lastSemResultName,
                  ]
                    .filter(Boolean)
                    .map((docName) => (
                      <span
                        key={docName}
                        className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 font-mono text-[11px]"
                      >
                        {docName}
                      </span>
                    ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDriveId(null);
                    setShowProfileEditor(true);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold cursor-pointer"
                >
                  Edit Saved Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRegisterDrive(confirmDrive.id, profileForm);
                    setConfirmDriveId(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer"
                >
                  Confirm &amp; Register
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4 Student KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-sky-50/70 via-white to-white dark:from-sky-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-sky-200/70 dark:border-[#232938] border-t-4 border-t-sky-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">Eligible Drives</div>
          <div className="font-mono text-2xl font-bold text-slate-950 dark:text-white tabular-nums mt-1.5">
            {eligibleCount}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Matching your CGPA &amp; branch</div>
        </div>
        <div className="bg-gradient-to-br from-amber-50/70 via-white to-white dark:from-amber-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-amber-200/70 dark:border-[#232938] border-t-4 border-t-amber-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">Applied Drives</div>
          <div className="font-mono text-2xl font-bold text-amber-700 dark:text-amber-300 tabular-nums mt-1.5">
            {myApps.length}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Company identities unlocked</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-50/70 via-white to-white dark:from-emerald-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-emerald-200/70 dark:border-[#232938] border-t-4 border-t-emerald-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Screening Passed</div>
          <div className="font-mono text-2xl font-bold text-emerald-700 dark:text-[#34D562] tabular-nums mt-1.5">
            {passedTests}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Assessments cleared</div>
        </div>
        <div className="bg-gradient-to-br from-indigo-50/70 via-white to-white dark:from-indigo-500/10 dark:via-[#11141C] dark:to-[#11141C] border border-indigo-200/70 dark:border-[#232938] border-t-4 border-t-indigo-500 rounded-2xl p-5 shadow-xs">
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">Shortlists / Offers</div>
          <div className="font-mono text-2xl font-bold text-indigo-700 dark:text-indigo-300 tabular-nums mt-1.5">
            {offersOrShortlists}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Active interview pipelines</div>
        </div>
      </div>

      {/* My Applied Drives */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#232938] flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-[#34D562]" /> My Applied Drives &amp; Screening Tests
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Registered drives reveal the full company name and unlock their screening test.
            </p>
          </div>
        </div>

        {myApps.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            You haven&apos;t registered for any drives yet. Register below to reveal company names.
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-[#1E2433]">
            {myApps.map((app) => {
              const drive = drives.find((d) => d.id === app.driveId);
              if (!drive) return null;
              const test = screeningTests.find((t) => t.driveId === drive.id);

              return (
                <div
                  key={app.id}
                  className="p-5 space-y-4 hover:bg-slate-50 dark:hover:bg-[#161B26]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 rounded-md">
                          {drive.opening.driveCode}
                        </span>
                        <h4 className="text-base font-semibold text-slate-900 dark:text-white">
                          {drive.company.brandName}
                        </h4>
                        <VerificationBadgePill badge={drive.verification.badge} />
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {drive.opening.roleTitle} ·{' '}
                        <span className="font-mono text-slate-900 dark:text-slate-200">
                          ₹{drive.opening.ctcTotalLpa} LPA
                        </span>
                      </p>
                      {app.status === 'Shortlisted' && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          You are Shortlisted! Shortlist shared with your College TPO.
                        </div>
                      )}
                      {app.status === 'Offered' && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/30 text-xs font-bold text-amber-900 dark:text-amber-300">
                          <Award className="w-3.5 h-3.5" />
                          Congratulations! Offer Extended by Company.
                        </div>
                      )}
                      {app.removedByTpo && (
                        <p className="text-xs text-rose-600 dark:text-rose-300">
                          Removed by TPO ({app.removedByTpo.tpoName} · {app.removedByTpo.category}):{' '}
                          {app.removedByTpo.reason}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {app.screeningScore !== undefined && (
                        <span className="font-mono text-xs px-2.5 py-1 rounded bg-slate-100 dark:bg-[#141821] border border-slate-200 dark:border-[#262E3D] text-slate-800 dark:text-slate-200">
                          {test?.scoresPublished ? `Score: ${app.screeningScore}%` : 'Score Pending Release'}
                        </span>
                      )}
                      <ApplicationStatusPill status={app.status} />
                      {test && app.status !== 'Removed by TPO' && (
                        <button
                          onClick={() => onOpenTestRunner(test.id, drive.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-xs font-semibold cursor-pointer"
                        >
                          <ClipboardCheck className="w-3.5 h-3.5" />
                          {app.screeningScore !== undefined ? 'Retake Test' : 'Take Screening Test'}
                        </button>
                      )}
                      <button
                        onClick={() => onInspectDrive(drive.id)}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#262E3D] text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1B202C] cursor-pointer"
                      >
                        View Drive
                      </button>
                    </div>
                  </div>
                  <StudentRoadmapStepper status={app.status} />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Available Masked Openings */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#232938]">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Available Placement Openings
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Company names are revealed upon registration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5">
          {availableDrives.map((drive) => {
            const eligible =
              student.cgpa >= drive.opening.minCgpa &&
              student.backlogs <= drive.opening.maxBacklogs &&
              drive.opening.allowedBranches.includes(student.branch);

            return (
              <div
                key={drive.id}
                className="bg-slate-50 dark:bg-[#0B0D13] border border-slate-200 dark:border-[#232938] rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 px-2.5 py-0.5 rounded-md">
                      <EyeOff className="w-3.5 h-3.5" /> Partner Confidential
                    </span>
                    <VerificationBadgePill badge={drive.verification.badge} />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">{drive.opening.driveCode}</div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                      {drive.maskedAlias}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{drive.opening.roleTitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <span className="font-mono text-slate-900 dark:text-white font-semibold">
                      ₹{drive.opening.ctcTotalLpa} LPA
                    </span>
                    <span>· {drive.opening.jobType}</span>
                    <span>· Min CGPA {drive.opening.minCgpa}</span>
                    <span>· Deadline {formatDateShort(drive.opening.registrationDeadline)}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-[#232938] flex items-center justify-between gap-2">
                  {eligible ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <Award className="w-3.5 h-3.5" /> Eligible
                    </span>
                  ) : (
                    <span className="text-xs text-amber-700 dark:text-amber-300">Check Eligibility Criteria</span>
                  )}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onInspectDrive(drive.id)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#262E3D] text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1B202C] cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => setConfirmDriveId(drive.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-xs font-semibold cursor-pointer"
                    >
                      Register &amp; Reveal
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
