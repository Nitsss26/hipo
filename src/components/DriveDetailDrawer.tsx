import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileCheck2,
  Lock,
  Phone,
  Shield,
  UserMinus,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import type {
  CompanyDrive,
  MaskLevel,
  RemovalReasonCategory,
  Role,
  ScreeningTest,
  StudentApplication,
  TpoProfile,
  VerificationBadge,
} from '../types/portal';
import {
  canViewCompanyPoC,
  canViewFullCorporateDetails,
  formatDateShort,
  getDisplayCompanyName,
  isCompanyNameVisible,
} from '../utils/visibility';
import {
  ApplicationStatusPill,
  MaskingStatusPill,
  VerificationBadgePill,
} from './Badges';
import { QuestionPrompt } from './QuestionPrompt';

export type DrawerTab = 'opening' | 'verification' | 'poc' | 'pipeline' | 'screening';

interface DriveDetailDrawerProps {
  drive: CompanyDrive;
  role: Role;
  roleSubRole?: string;
  applications: StudentApplication[];
  screeningTest?: ScreeningTest;
  currentStudentId: string;
  tpoProfile: TpoProfile;
  initialTab?: DrawerTab;
  onClose: () => void;
  onToggleTpoDisplay: (driveId: string) => void;
  onToggleRoleVisibility?: (driveId: string, target: 'manager' | 'om' | 'tpo' | 'students') => void;
  onToggleTestAnswerVisibility?: (
    testId: string,
    target: 'staff' | 'afterTest'
  ) => void;
  onSetMaskLevel?: (driveId: string, level: MaskLevel) => void;
  onRequestUnmask?: (driveId: string, reason: string) => void;
  canRequestUnmask?: boolean;
  onUpdateBadge: (driveId: string, badge: VerificationBadge, notes: string) => void;
  onToggleVerificationCheck: (
    driveId: string,
    checkKey: keyof CompanyDrive['verification']['checks']
  ) => void;
  onRegisterStudent: (driveId: string) => void;
  onRemoveStudentByTpo: (
    applicationId: string,
    category: RemovalReasonCategory,
    reason: string
  ) => void;
  onShortlistStudent?: (applicationId: string) => void;
  onOpenTestRunner: (testId: string, driveId: string) => void;
  onOpenTestBuilder: (driveId: string) => void;
}

export const DriveDetailDrawer: React.FC<DriveDetailDrawerProps> = ({
  drive,
  role,
  roleSubRole,
  applications,
  screeningTest,
  currentStudentId,
  tpoProfile,
  initialTab = 'opening',
  onClose,
  onToggleTpoDisplay,
  onToggleRoleVisibility,
  onToggleTestAnswerVisibility,
  onSetMaskLevel,
  onRequestUnmask,
  canRequestUnmask,
  onUpdateBadge,
  onToggleVerificationCheck,
  onRegisterStudent,
  onRemoveStudentByTpo,
  onShortlistStudent,
  onOpenTestRunner,
  onOpenTestBuilder,
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>(initialTab);
  const [auditNoteInput, setAuditNoteInput] = useState(drive.verification.auditNotes);
  const [removingAppId, setRemovingAppId] = useState<string | null>(null);
  const [removalCategory, setRemovalCategory] = useState<RemovalReasonCategory>(
    'Already Placed (Dream Offer)'
  );
  const [removalReason, setRemovalReason] = useState('');
  const [unmaskReason, setUnmaskReason] = useState('');

  const visibility = isCompanyNameVisible(drive, role, applications, currentStudentId, roleSubRole);
  const fullCorpDetailsVisible = canViewFullCorporateDetails(drive, role, roleSubRole);
  const displayCompanyName = getDisplayCompanyName(drive, role, applications, currentStudentId, roleSubRole);
  const pocAllowed = canViewCompanyPoC(role);

  const driveApps = applications.filter(
    (a) => a.driveId === drive.id && (role !== 'tpo' || a.collegeName === tpoProfile.collegeName)
  );
  const currentStudentApp = driveApps.find((a) => a.studentId === currentStudentId);

  const verificationItems: {
    key: keyof CompanyDrive['verification']['checks'];
    label: string;
    value: string;
  }[] = [
    {
      key: 'cinVerified',
      label: 'Corporate Identification Number (CIN)',
      value: fullCorpDetailsVisible
        ? drive.verification.cin
        : 'Confidential (Requires Level 3 Admin Share)',
    },
    {
      key: 'gstVerified',
      label: 'GSTIN Registration',
      value: fullCorpDetailsVisible
        ? drive.verification.gst
        : 'Confidential (Requires Level 3 Admin Share)',
    },
    {
      key: 'employeeCountVerified',
      label: `Employee Headcount (${drive.verification.employeeSource})`,
      value: drive.verification.employeeCount,
    },
    {
      key: 'hrDomainVerified',
      label: 'HR Mail (Official Company Domain)',
      value: fullCorpDetailsVisible
        ? drive.verification.hrEmail
        : 'Confidential (Requires Level 3 Admin Share)',
    },
    {
      key: 'establishmentVerified',
      label: 'Years of Establishment',
      value: `${drive.verification.yearsOfEstablishment} years`,
    },
    {
      key: 'officeLocationVerified',
      label: 'Real Office Location',
      value: fullCorpDetailsVisible
        ? drive.verification.realOfficeLocation
        : `${drive.company.hqCity} (Full address confidential)`,
    },
  ];

  const verifiedCount = Object.values(drive.verification.checks).filter(Boolean).length;

  const handleConfirmRemoval = (appId: string) => {
    if (!removalReason.trim()) return;
    onRemoveStudentByTpo(appId, removalCategory, removalReason.trim());
    setRemovingAppId(null);
    setRemovalReason('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 dark:bg-black/75 backdrop-blur-xs">
      <div
        className="animate-drawer-in w-full max-w-3xl bg-white dark:bg-[#0B0D13] h-full border-l border-slate-200 dark:border-[#262E40] flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Placement Drive Details"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-[#262E40] flex items-start justify-between gap-4 bg-slate-50 dark:bg-[#11141C]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 rounded-md">
                {drive.opening.driveCode}
              </span>
              <VerificationBadgePill badge={drive.verification.badge} />
              <MaskingStatusPill
                masked={!visibility.visible}
                label={visibility.visible ? 'Company Revealed' : 'Partner Confidential'}
              />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white truncate">{displayCompanyName}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-200 mt-0.5">
              {drive.opening.roleTitle} ·{' '}
              <span className="font-mono font-bold text-amber-700 dark:text-[#F3D27A] tabular-nums">
                ₹{drive.opening.ctcTotalLpa} LPA
              </span>{' '}
              · {drive.opening.jobType}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-[#1C2230] transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role-Specific Action Banner */}
        {role === 'admin' && (
          <div className="px-6 py-3.5 bg-slate-100/80 dark:bg-[#10131A] border-b border-slate-200 dark:border-[#1E2430] text-slate-700 dark:text-slate-200 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-amber-600 dark:text-[#D4AF37] shrink-0" />
                <span>
                  <strong className="text-slate-900 dark:text-white">Visibility Level {drive.maskLevel}:</strong>{' '}
                  {drive.maskLevel === 0
                    ? 'Confidential to TPO & Students.'
                    : drive.maskLevel === 1
                    ? 'Visible to TPO (Students reveal on registration).'
                    : drive.maskLevel === 2
                    ? 'Visible to TPO & Registered Students.'
                    : 'Full company details revealed.'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {onSetMaskLevel && (
                  <select
                    value={drive.maskLevel}
                    onChange={(e) => onSetMaskLevel(drive.id, Number(e.target.value) as MaskLevel)}
                    className="bg-white dark:bg-[#07080B] text-slate-900 dark:text-white border border-slate-300 dark:border-[#262E3D] rounded-lg px-2.5 py-1.5 text-xs"
                  >
                    <option value={0}>Level 0 · Confidential</option>
                    <option value={1}>Level 1 · TPO Visible</option>
                    <option value={2}>Level 2 · Reg Students</option>
                    <option value={3}>Level 3 · Full Company Details</option>
                  </select>
                )}
                <button
                  onClick={() => onToggleTpoDisplay(drive.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    drive.isDisplayedToTpo
                      ? 'bg-white dark:bg-[#141821] hover:bg-slate-50 dark:hover:bg-[#1B202C] text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-[#262E3D]'
                      : 'bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505]'
                  }`}
                >
                  {drive.isDisplayedToTpo ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Hide from TPO
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" /> Show TPO
                    </>
                  )}
                </button>
              </div>
            </div>

            {onToggleRoleVisibility && (
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
                  Admin Reveal / Revoke Access:
                </span>
                {(
                  [
                    { key: 'manager', label: 'Head of Institute', active: drive.visibleToManager === true },
                    { key: 'om', label: 'Operation Manager', active: drive.visibleToOm === true },
                    { key: 'tpo', label: 'TPO', active: drive.isDisplayedToTpo },
                    { key: 'students', label: 'Students (Post-Reg)', active: drive.revealOnStudentRegistration },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onToggleRoleVisibility(drive.id, item.key)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                      item.active
                        ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                        : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {item.label}: {item.active ? 'Visible' : 'Hidden'}
                  </button>
                ))}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-700 dark:text-slate-300 pt-1">
              <strong className="text-slate-900 dark:text-white mr-1">Confidentiality Guide:</strong>
              <span className="px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium">
                Level 0 = Masked
              </span>
              <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-500/20 text-sky-900 dark:text-sky-200 font-medium">
                Level 1 = TPO Visible
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 font-medium">
                Level 2 = Post-Reg Student
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-200 font-medium">
                Level 3 = Full Details to TPO/HoI (PoC Admin-only)
              </span>
            </div>
          </div>
        )}

        {(role === 'tpo' ||
          (role === 'manager' && roleSubRole !== 'Operation Manager' && roleSubRole !== 'OM')) &&
          (canRequestUnmask ?? true) &&
          onRequestUnmask &&
          !drive.isDisplayedToTpo && (
          <div className="px-6 py-3 bg-slate-100/80 dark:bg-[#10131A] border-b border-slate-200 dark:border-[#1E2430] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-700 dark:text-slate-300">
              Drive is confidential from TPO. Raise an unmask request to Admin ({role === 'tpo' ? 'TPO' : 'Head of Institute'})?
            </span>
            <div className="flex items-center gap-2">
              <input
                value={unmaskReason}
                onChange={(e) => setUnmaskReason(e.target.value)}
                placeholder="Reason for reveal request..."
                className="bg-white dark:bg-[#07080B] text-slate-900 dark:text-white border border-slate-300 dark:border-[#262E3D] rounded px-2.5 py-1 text-xs w-52"
              />
              <button
                disabled={!unmaskReason.trim()}
                onClick={() => {
                  onRequestUnmask(drive.id, unmaskReason.trim());
                  setUnmaskReason('');
                }}
                className="px-3 py-1 rounded bg-amber-50 dark:bg-[#D4AF37]/15 text-amber-800 dark:text-[#F3D27A] border border-amber-300 dark:border-[#D4AF37]/35 font-semibold disabled:opacity-40 cursor-pointer"
              >
                Request Reveal
              </button>
            </div>
          </div>
        )}

        {role === 'student' && (
          <div className="px-6 py-3.5 bg-slate-100/80 dark:bg-[#10131A] border-b border-slate-200 dark:border-[#1E2430] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700 dark:text-slate-200">
            <div>
              {currentStudentApp ? (
                <span>
                  <strong className="text-emerald-700 dark:text-[#34D562]">Registered:</strong> Company identity (
                  <span className="font-semibold text-slate-900 dark:text-white">{drive.company.brandName}</span>) unlocked.
                  Status: <span className="font-semibold text-slate-900 dark:text-white">{currentStudentApp.status}</span>
                </span>
              ) : (
                <span>
                  <strong className="text-amber-700 dark:text-[#F3D27A]">Partner Confidential:</strong> Register for this
                  drive to reveal the company name and unlock the screening test.
                </span>
              )}
            </div>
            {!currentStudentApp && (
              <button
                onClick={() => onRegisterStudent(drive.id)}
                className="px-4 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-xs font-semibold transition-colors cursor-pointer"
              >
                Register &amp; Reveal Company
              </button>
            )}
          </div>
        )}

        {/* Navigation Tabs (Strictly Permission-Gated) */}
        <div className="px-6 border-b border-slate-200 dark:border-[#262E40] flex gap-6 overflow-x-auto bg-white dark:bg-[#0D1017]">
          {(
            [
              { id: 'opening', label: 'Opening Details' },
              { id: 'verification', label: `Verification (${verifiedCount}/6)` },
              ...(pocAllowed ? [{ id: 'poc' as DrawerTab, label: 'Company PoC' }] : []),
              ...(role !== 'student'
                ? [{ id: 'pipeline' as DrawerTab, label: `Students (${driveApps.length})` }]
                : []),
              { id: 'screening', label: 'Screening Test' },
            ] as { id: DrawerTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3.5 text-xs font-semibold border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-emerald-600 dark:border-[#D4AF37] text-emerald-700 dark:text-[#F9E29C]'
                  : 'border-transparent text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'opening' && (
            <div className="space-y-6">
              {/* Company Overview */}
              <section className="border border-indigo-200/80 dark:border-[#262E40] border-t-4 border-t-indigo-500 rounded-xl p-5 bg-white dark:bg-[#131722] shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-indigo-700 dark:text-[#E5C158] uppercase tracking-wider flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-indigo-600 dark:text-[#D4AF37]" /> Company Profile
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold">
                    {visibility.reason}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3 text-sm">
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#1A2030] border border-slate-200/80 dark:border-[#2D364C]">
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">Company Name</div>
                    <div className="font-bold text-slate-950 dark:text-white mt-1 text-base">
                      {displayCompanyName}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-indigo-50/50 dark:bg-[#1A2030] border border-indigo-100 dark:border-[#2D364C]">
                    <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">Sector</div>
                    <div className="font-semibold text-slate-900 dark:text-white mt-1">{drive.company.sector}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-sky-50/60 dark:bg-[#1A2030] border border-sky-100 dark:border-[#2D364C]">
                    <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">HQ &amp; Size</div>
                    <div className="font-semibold text-slate-900 dark:text-white mt-1">
                      {drive.company.hqCity} · {drive.company.companySize}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 mt-4 leading-relaxed border-t border-slate-200 dark:border-[#262E40] pt-4">
                  {visibility.visible
                    ? drive.company.about
                    : `Verified ${drive.company.sector} employer. Full legal name, website, and office street address remain confidential until Admin enables TPO visibility or student completes registration.`}
                </p>
              </section>

              {/* Compensation & Opening Specs */}
              <section className="border border-emerald-200/80 dark:border-[#262E40] border-t-4 border-t-emerald-500 rounded-xl p-5 bg-white dark:bg-[#131722] shadow-xs">
                <h3 className="text-xs font-bold text-emerald-800 dark:text-[#E5C158] uppercase tracking-wider mb-4">
                  Compensation &amp; Role Specification
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-3.5 rounded-xl bg-amber-50/85 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30">
                    <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">Total CTC</div>
                    <div className="font-mono text-lg font-bold text-amber-900 dark:text-[#F9E29C] tabular-nums mt-1">
                      ₹{drive.opening.ctcTotalLpa} LPA
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-emerald-50/85 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
                    <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Fixed Base</div>
                    <div className="font-mono text-lg font-bold text-emerald-950 dark:text-[#34D562] tabular-nums mt-1">
                      ₹{drive.opening.ctcBaseLpa} LPA
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-indigo-50/85 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30">
                    <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">Openings</div>
                    <div className="font-mono text-lg font-bold text-indigo-950 dark:text-white tabular-nums mt-1">
                      {drive.opening.openPositions} Roles
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-sky-50/85 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/30">
                    <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">Work Mode</div>
                    <div className="text-base font-bold text-sky-950 dark:text-white mt-1">
                      {drive.opening.workMode}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5 pt-5 border-t border-slate-200 dark:border-[#262E40] text-sm">
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#1A2030] border border-slate-200/80 dark:border-[#2D364C]">
                    <span className="text-slate-600 dark:text-slate-300 font-semibold text-xs block">Min CGPA</span>
                    <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300 text-base mt-0.5 block">
                      {drive.opening.minCgpa.toFixed(1)}
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#1A2030] border border-slate-200/80 dark:border-[#2D364C]">
                    <span className="text-slate-600 dark:text-slate-300 font-semibold text-xs block">Max Active Backlogs</span>
                    <span className="font-mono font-bold text-rose-700 dark:text-rose-300 text-base mt-0.5 block">
                      {drive.opening.maxBacklogs}
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#1A2030] border border-slate-200/80 dark:border-[#2D364C]">
                    <span className="text-slate-600 dark:text-slate-300 font-semibold text-xs block">Registration Deadline</span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 text-base mt-0.5 block">
                      {formatDateShort(drive.opening.registrationDeadline)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-slate-200 dark:border-[#262E40] space-y-4">
                  <div>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-2">Allowed Branches</span>
                    <div className="flex flex-wrap gap-2">
                      {drive.opening.allowedBranches.map((b) => (
                        <span
                          key={b}
                          className="px-2.5 py-1 text-xs font-mono font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-200 rounded-lg border border-indigo-200 dark:border-indigo-500/30"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Arrow-Wise Hiring Workflow */}
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-300 block mb-2.5">Hiring Workflow</span>
                    <div className="flex flex-wrap items-center gap-2">
                      {drive.opening.rounds.map((r, idx) => (
                        <React.Fragment key={`${r}-${idx}`}>
                          <div className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white dark:bg-[#1A2030] text-slate-800 dark:text-white border border-slate-200 dark:border-[#2D364C] rounded-lg">
                            <span className="w-5 h-5 rounded-full bg-amber-50 dark:bg-[#D4AF37]/15 border border-amber-300 dark:border-[#D4AF37]/40 text-amber-700 dark:text-[#F3D27A] font-mono text-[11px] font-bold flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <span>{r}</span>
                          </div>
                          {idx < drive.opening.rounds.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-amber-600 dark:text-[#D4AF37] shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'verification' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-[#262E40] bg-slate-50 dark:bg-[#131722]">
                <div>
                  <div className="text-xs font-bold text-amber-700 dark:text-[#E5C158] uppercase tracking-wider">
                    Authentic Company Verification ({drive.verification.score ?? verifiedCount * 16}/100)
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                    {verifiedCount} of 6 compliance checks verified · Last audited by{' '}
                    {drive.verification.lastAuditedBy}
                  </div>
                </div>
                <VerificationBadgePill badge={drive.verification.badge} />
              </div>

              <div className="divide-y divide-slate-200 dark:divide-[#262E40] border border-slate-200 dark:border-[#262E40] rounded-xl bg-white dark:bg-[#131722]">
                {verificationItems.map((item) => {
                  const passed = drive.verification.checks[item.key];
                  return (
                    <div
                      key={item.key}
                      className="p-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-slate-500 dark:text-slate-300">{item.label}</div>
                        <div className="text-sm font-mono font-medium text-slate-900 dark:text-white mt-1 break-all">
                          {item.value}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {passed ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-[#34D562] bg-emerald-50 dark:bg-[#34D562]/10 border border-emerald-200 dark:border-[#34D562]/30 px-2.5 py-1 rounded">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/35 px-2.5 py-1 rounded">
                            <XCircle className="w-3.5 h-3.5" /> Unverified
                          </span>
                        )}
                        {role === 'admin' && (
                          <button
                            onClick={() => onToggleVerificationCheck(drive.id, item.key)}
                            className="text-xs px-2.5 py-1 rounded border border-slate-300 dark:border-[#2D364C] hover:bg-slate-50 dark:hover:bg-[#1A2030] text-slate-700 dark:text-slate-200 cursor-pointer"
                          >
                            Toggle
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {role === 'admin' ? (
                <div className="p-5 rounded-xl border border-slate-200 dark:border-[#262E40] bg-slate-50 dark:bg-[#131722] space-y-3">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
                    Admin Verification Mode Assignment
                  </div>
                  <textarea
                    value={auditNoteInput}
                    onChange={(e) => setAuditNoteInput(e.target.value)}
                    rows={2}
                    placeholder="Audit justification note..."
                    className="w-full text-sm bg-white dark:bg-[#090B10] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2D364C] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-[#D4AF37]"
                  />
                  <div className="flex flex-wrap gap-2.5">
                    {(['gold', 'silver', 'none'] as VerificationBadge[]).map((b) => (
                      <button
                        key={b}
                        onClick={() => onUpdateBadge(drive.id, b, auditNoteInput)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          drive.verification.badge === b
                            ? 'bg-emerald-600 dark:bg-[#34D562] text-white dark:text-[#050505] border-emerald-600 dark:border-[#34D562]'
                            : 'bg-white dark:bg-[#090B10] text-slate-700 dark:text-slate-200 border-slate-300 dark:border-[#2D364C] hover:bg-slate-100 dark:hover:bg-[#1A2030]'
                        }`}
                      >
                        Set {b === 'gold' ? 'Gold Badge' : b === 'silver' ? 'Silver Badge' : 'No Badge'}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-slate-200 dark:border-[#262E40] bg-slate-50 dark:bg-[#131722] text-sm text-slate-700 dark:text-slate-200">
                  <strong className="text-slate-900 dark:text-white">Audit Notes:</strong>{' '}
                  {drive.verification.auditNotes}
                </div>
              )}
            </div>
          )}

          {activeTab === 'poc' && (
            <div>
              {pocAllowed ? (
                <div className="border border-slate-200 dark:border-[#262E40] rounded-xl p-6 bg-slate-50 dark:bg-[#131722] space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#262E40] pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        Company Point of Contact (PoC)
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        Strictly confidential — visible only to Founders &amp; Placement Head (Admin).
                      </p>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-semibold bg-amber-50 dark:bg-[#D4AF37]/15 text-amber-800 dark:text-[#F3D27A] border border-amber-200 dark:border-[#D4AF37]/35 rounded">
                      Admin-Only Access
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-300">Primary PoC Name</div>
                      <div className="font-semibold text-slate-900 dark:text-white text-base mt-1">{drive.poc.name}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-300">Designation</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200 mt-1">
                        {drive.poc.designation}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-300">Direct Phone</div>
                      <div className="font-mono font-medium text-amber-700 dark:text-[#F3D27A] mt-1 flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        {drive.poc.phone}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-300">Corporate Email</div>
                      <div className="font-mono font-medium text-slate-900 dark:text-white mt-1">
                        {drive.poc.email}
                      </div>
                    </div>
                    {drive.poc.escalationName && (
                      <div className="sm:col-span-2 pt-4 border-t border-slate-200 dark:border-[#262E40]">
                        <div className="text-xs text-slate-500 dark:text-slate-300">Escalation Contact</div>
                        <div className="font-medium text-slate-900 dark:text-white mt-1">
                          {drive.poc.escalationName} ·{' '}
                          <span className="font-mono text-amber-700 dark:text-[#F3D27A]">{drive.poc.escalationPhone}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="border border-slate-200 dark:border-[#262E40] rounded-xl p-10 bg-slate-50 dark:bg-[#131722] text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-[#1A2030] border border-slate-200 dark:border-[#2D364C] text-amber-600 dark:text-[#D4AF37] flex items-center justify-center mx-auto">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Company PoC Details Restricted
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    {role === 'manager'
                      ? 'Manager roles (AD, HoI, OM) have full operational access to drives, verification, and screening tests, except direct Company PoC details.'
                      : 'Direct Company PoC phone numbers and HR contacts are kept private to route all employer coordination through Geeks of Gurukul.'}
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'pipeline' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-600 dark:text-[#D4AF37]" /> Student Application Pipeline
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Full transparency across all registered candidates and TPO actions.
                </p>
              </div>

              {driveApps.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-slate-300 dark:border-[#2D364C] rounded-xl text-sm text-slate-500 dark:text-slate-300">
                  No students have registered for this drive yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-[#262E40] border border-slate-200 dark:border-[#262E40] rounded-xl bg-white dark:bg-[#131722]">
                  {driveApps.map((app) => (
                    <div key={app.id} className="p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-semibold text-slate-900 dark:text-white">
                              {app.studentName}
                            </span>
                            <span className="font-mono text-xs text-slate-500 dark:text-slate-300">{app.rollNo}</span>
                          </div>
                          <div className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                            {app.branch} · CGPA{' '}
                            <span className="font-mono font-semibold text-slate-900 dark:text-white">
                              {app.cgpa}
                            </span>{' '}
                            · {app.collegeName}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {app.screeningScore !== undefined && (
                            <span className="font-mono text-xs px-2.5 py-1 rounded bg-slate-100 dark:bg-[#1A2030] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#2D364C]">
                              {role === 'admin' || role === 'company' || screeningTest?.scoresPublished
                                ? `Score: ${app.screeningScore}%`
                                : 'Score Pending Release'}
                            </span>
                          )}
                          {(role === 'company' || role === 'admin') &&
                            onShortlistStudent &&
                            app.status !== 'Shortlisted' &&
                            app.status !== 'Offered' &&
                            app.status !== 'Removed by TPO' && (
                              <button
                                type="button"
                                onClick={() => onShortlistStudent(app.id)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                              >
                                Shortlist &amp; Notify
                              </button>
                            )}
                          <ApplicationStatusPill status={app.status} />
                        </div>
                      </div>

                      {app.removedByTpo && (
                        <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-sm text-rose-800 dark:text-rose-200 flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="font-semibold">
                              Removed by {app.removedByTpo.tpoName} ({app.removedByTpo.collegeName})
                            </div>
                            <div className="mt-0.5 text-rose-700 dark:text-rose-300">
                              [{app.removedByTpo.category}] {app.removedByTpo.reason}
                            </div>
                          </div>
                        </div>
                      )}

                      {role === 'tpo' && app.status !== 'Removed by TPO' && (
                        <div className="pt-1">
                          {removingAppId === app.id ? (
                            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090B10] border border-slate-200 dark:border-[#262E40] space-y-2.5">
                              <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200">
                                Mandatory Removal Category &amp; Reason ({tpoProfile.tpoName})
                              </label>
                              <select
                                value={removalCategory}
                                onChange={(e) =>
                                  setRemovalCategory(e.target.value as RemovalReasonCategory)
                                }
                                className="w-full text-xs bg-white dark:bg-[#131722] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2D364C] rounded-md px-3 py-2"
                              >
                                <option value="Already Placed (Dream Offer)">Already Placed (Dream Offer)</option>
                                <option value="Academic / Attendance Hold">Academic / Attendance Hold</option>
                                <option value="Disciplinary Action">Disciplinary Action</option>
                                <option value="Eligibility Mismatch">Eligibility Mismatch</option>
                                <option value="Student Withdrew">Student Withdrew</option>
                              </select>
                              <input
                                type="text"
                                value={removalReason}
                                onChange={(e) => setRemovalReason(e.target.value)}
                                placeholder="e.g., Already placed in Tier-1 Dream Offer / Disciplinary hold"
                                className="w-full text-sm bg-white dark:bg-[#131722] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2D364C] rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
                              />
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleConfirmRemoval(app.id)}
                                  disabled={!removalReason.trim()}
                                  className="px-3.5 py-1.5 rounded-md text-xs font-bold bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white cursor-pointer"
                                >
                                  Confirm Remove Student
                                </button>
                                <button
                                  onClick={() => {
                                    setRemovingAppId(null);
                                    setRemovalReason('');
                                  }}
                                  className="px-3.5 py-1.5 rounded-md text-xs font-medium border border-slate-300 dark:border-[#2D364C] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1A2030] cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setRemovingAppId(app.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 cursor-pointer"
                            >
                              <UserMinus className="w-3.5 h-3.5" /> Remove Student from Drive
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'screening' && (
            <div className="space-y-4">
              {screeningTest ? (
                <div className="border border-slate-200 dark:border-[#262E40] rounded-xl p-6 bg-slate-50 dark:bg-[#131722] space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-amber-700 dark:text-[#E5C158] uppercase tracking-wider flex items-center gap-1.5">
                        <ClipboardCheck className="w-4 h-4 text-amber-600 dark:text-[#D4AF37]" /> Active Screening Assessment
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                        {screeningTest.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                        Created by {screeningTest.createdByName}
                      </p>
                    </div>
                    <span className="font-mono text-xs px-3 py-1 rounded bg-white dark:bg-[#1A2030] text-slate-800 dark:text-white border border-slate-200 dark:border-[#2D364C]">
                      {screeningTest.questions.length} MCQs · {screeningTest.durationMinutes} min
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm pt-3 border-t border-slate-200 dark:border-[#262E40]">
                    <div>
                      <span className="text-slate-500 dark:text-slate-300">Passing Cutoff:</span>{' '}
                      <span className="font-mono font-semibold text-amber-700 dark:text-[#F3D27A]">
                        {screeningTest.passingPercentage}%
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-300">Author Role:</span>{' '}
                      <span className="font-semibold capitalize text-slate-900 dark:text-white">
                        {screeningTest.createdByRole}
                      </span>
                    </div>
                  </div>

                  {role === 'student' && (
                    <div className="pt-2">
                      {!currentStudentApp ? (
                        <div className="p-3.5 rounded-lg bg-amber-50 dark:bg-[#D4AF37]/10 border border-amber-200 dark:border-[#D4AF37]/30 text-sm text-amber-800 dark:text-[#F3D27A]">
                          Register for this drive first to unlock and attempt the screening test.
                        </div>
                      ) : currentStudentApp.status === 'Removed by TPO' ? (
                        <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-sm text-rose-800 dark:text-rose-200">
                          You were removed from this drive by your TPO ({currentStudentApp.removedByTpo?.reason}).
                        </div>
                      ) : (
                        <button
                          onClick={() => onOpenTestRunner(screeningTest.id, drive.id)}
                          className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-sm font-bold cursor-pointer"
                        >
                          {currentStudentApp.screeningScore !== undefined
                            ? `Retake Screening Test (Last Score: ${currentStudentApp.screeningScore}%)`
                            : 'Start Screening Test'}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Full MCQ Question Preview — Strictly Restricted to Admin & Owning Recruiter unless unlocked */}
                  {(role === 'company' || role === 'admin') && onToggleTestAnswerVisibility && (
                    <div className="pt-3 border-t border-slate-200 dark:border-[#262E40] flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-600 dark:text-slate-300 mr-1">
                        Anti-Leak Answer Controls:
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleTestAnswerVisibility(screeningTest.id, 'staff')}
                        className={`px-3 py-1 rounded-full font-semibold border cursor-pointer ${
                          screeningTest.answersVisibleToStaff
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        HoI / OM / TPO Answers: {screeningTest.answersVisibleToStaff ? 'Visible' : 'Locked'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleTestAnswerVisibility(screeningTest.id, 'afterTest')}
                        className={`px-3 py-1 rounded-full font-semibold border cursor-pointer ${
                          screeningTest.answersVisibleAfterTest
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        Student Post-Test Solutions:{' '}
                        {screeningTest.answersVisibleAfterTest ? 'Allowed' : 'Locked'}
                      </button>
                    </div>
                  )}

                  {role === 'company' ||
                  role === 'admin' ||
                  (role === 'manager' && screeningTest.answersVisibleToStaff) ? (
                    <div className="pt-4 border-t border-slate-200 dark:border-[#262E40] space-y-4">
                      <div className="text-xs font-bold text-amber-700 dark:text-[#E5C158] uppercase tracking-wider">
                        MCQ Question Bank &amp; Answer Key
                      </div>
                      {screeningTest.questions.map((q, i) => (
                        <div
                          key={q.id}
                          className="p-4 rounded-xl bg-white dark:bg-[#1A2030] border border-slate-200 dark:border-[#2D364C] space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-amber-700 dark:text-[#F3D27A]">
                              Q{i + 1} · {q.topic}
                            </span>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 dark:bg-[#34D562]/15 text-emerald-700 dark:text-[#34D562] border border-emerald-200 dark:border-[#34D562]/30">
                              Answer: Option {String.fromCharCode(65 + q.correctIndex)}
                            </span>
                          </div>
                          <QuestionPrompt
                            prompt={q.prompt}
                            className="text-sm font-medium text-slate-900 dark:text-white"
                          />
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const isCorrect = optIdx === q.correctIndex;
                              return (
                                <div
                                  key={optIdx}
                                  className={`px-3 py-2 rounded-lg border text-xs flex items-center gap-2 ${
                                    isCorrect
                                      ? 'bg-emerald-50 dark:bg-[#34D562]/15 border-emerald-300 dark:border-[#34D562]/50 text-emerald-950 dark:text-white font-semibold'
                                      : 'bg-slate-50 dark:bg-[#0D1017] border-slate-200 dark:border-[#262E40] text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  <span className="font-mono font-bold text-amber-700 dark:text-[#E5C158]">
                                    {String.fromCharCode(65 + optIdx)}.
                                  </span>
                                  <span className="flex-1">{opt}</span>
                                  {isCorrect && (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D562] shrink-0" />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          {q.explanation && (
                            <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0D1017] border border-slate-200 dark:border-[#262E40] text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                              <strong className="text-amber-700 dark:text-[#E5C158]">Explanation:</strong>{' '}
                              {q.explanation}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : role === 'manager' || role === 'tpo' ? (
                    <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
                      <Lock className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>
                        <strong>Anti-Leak Protection Active:</strong> Question paper and answer keys are hidden from Head of Institute, Operation Manager, and TPO unless explicitly unlocked by Admin or the Recruiter.
                      </span>
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="border border-dashed border-slate-300 dark:border-[#2D364C] rounded-xl p-10 text-center space-y-3 bg-slate-50 dark:bg-[#131722]">
                  <FileCheck2 className="w-9 h-9 text-slate-400 mx-auto" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      No Screening Test Configured
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-sm mx-auto">
                      Companies can create a screening test directly, or a GoG Manager (AD / HoI / OM)
                      can author one on behalf of the company.
                    </p>
                  </div>
                  {(role === 'company' || role === 'manager' || role === 'admin') && (
                    <button
                      onClick={() => onOpenTestBuilder(drive.id)}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-sm font-bold cursor-pointer"
                    >
                      Create Screening Test {role === 'manager' ? '(On Behalf of Company)' : ''}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
