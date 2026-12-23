import React, { useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, Lock, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import type { CompanyDrive, VerificationBadge } from '../types/portal';
import { computeVerificationScore } from '../utils/visibility';

interface CompanyRegistrationModalProps {
  onClose: () => void;
  onSubmitDrive: (drive: CompanyDrive) => void;
  existingCount: number;
}

export const CompanyRegistrationModal: React.FC<CompanyRegistrationModalProps> = ({
  onClose,
  onSubmitDrive,
  existingCount,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const [legalName, setLegalName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [sector, setSector] = useState('Enterprise SaaS');
  const [website, setWebsite] = useState('');
  const [companySize, setCompanySize] = useState('200–500 employees');
  const [hqCity, setHqCity] = useState('Bengaluru');
  const [about, setAbout] = useState('');

  const [cin, setCin] = useState('');
  const [gst, setGst] = useState('');
  const [employeeCount, setEmployeeCount] = useState('');
  const [employeeSource, setEmployeeSource] = useState<'LinkedIn' | 'EPFO' | 'AmbitionBox' | 'Self-Declared'>('LinkedIn');
  const [hrEmail, setHrEmail] = useState('');
  const [yearsOfEstablishment, setYearsOfEstablishment] = useState(5);
  const [realOfficeLocation, setRealOfficeLocation] = useState('');

  const [pocName, setPocName] = useState('');
  const [pocDesignation, setPocDesignation] = useState('');
  const [pocPhone, setPocPhone] = useState('');
  const [pocEmail, setPocEmail] = useState('');
  const [escalationName, setEscalationName] = useState('');
  const [escalationPhone, setEscalationPhone] = useState('');

  const [roleTitle, setRoleTitle] = useState('');
  const [ctcTotalLpa, setCtcTotalLpa] = useState(12.5);
  const [ctcBaseLpa, setCtcBaseLpa] = useState(10.0);
  const [jobType, setJobType] = useState<'Full-Time' | 'Intern + PPO' | 'Internship'>('Full-Time');
  const [workMode, setWorkMode] = useState<'On-site' | 'Hybrid' | 'Remote'>('Hybrid');
  const [openPositions, setOpenPositions] = useState(10);
  const [minCgpa, setMinCgpa] = useState(7.0);
  const [branchesText, setBranchesText] = useState('CSE, ISE, ECE');
  const [registrationDeadline, setRegistrationDeadline] = useState('2026-12-30');
  const [driveDate, setDriveDate] = useState('2027-01-05');
  const [rounds, setRounds] = useState<string[]>([
    'GOG Screening Test',
    'Technical Interview',
    'HR Discussion',
  ]);
  const [newRoundInput, setNewRoundInput] = useState('');

  const isCorporateDomain =
    hrEmail.includes('@') &&
    !['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'].includes(
      hrEmail.split('@')[1]?.toLowerCase() || ''
    );

  const computeInitialChecks = () => {
    const cinVerified = cin.trim().length >= 15;
    const gstVerified = gst.trim().length === 15;
    const employeeCountVerified = employeeCount.trim().length > 0 && employeeSource !== 'Self-Declared';
    const hrDomainVerified = isCorporateDomain;
    const establishmentVerified = yearsOfEstablishment >= 1;
    const officeLocationVerified = realOfficeLocation.trim().length >= 10;

    const checks = {
      cinVerified,
      gstVerified,
      employeeCountVerified,
      hrDomainVerified,
      establishmentVerified,
      officeLocationVerified,
    };
    const { score, recommendedBadge } = computeVerificationScore(checks);

    return {
      checks,
      badge: recommendedBadge,
      score,
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const driveNum = 401 + existingCount;
    const { checks, badge, score } = computeInitialChecks();

    const newDrive: CompanyDrive = {
      id: `drv-${driveNum}`,
      maskedAlias: `${sector} Partner #GOG-${driveNum}`,
      maskLevel: 0,
      isDisplayedToTpo: false,
      revealOnStudentRegistration: true,
      createdAt: new Date().toISOString(),
      company: {
        legalName: legalName || `${brandName} Private Limited`,
        brandName: brandName || legalName,
        sector,
        website: website || 'https://company.example.com',
        companySize,
        hqCity,
        about:
          about ||
          `${brandName} is hiring campus talent through Geeks of Gurukul for ${roleTitle}.`,
      },
      verification: {
        cin: cin || 'Pending Submission',
        gst: gst || 'Pending Submission',
        employeeCount: employeeCount ? `${employeeCount} (${employeeSource})` : 'Not Provided',
        employeeSource,
        hrEmail,
        yearsOfEstablishment,
        realOfficeLocation,
        checks,
        score,
        badge,
        lastAuditedBy: 'Auto-Evaluated on Registration (Pending Admin Review)',
        auditNotes:
          badge === 'gold'
            ? 'All 6 registration fields met format & domain criteria.'
            : 'Submitted via Employer Portal; awaiting Admin verification sign-off.',
      },
      poc: {
        name: pocName,
        designation: pocDesignation,
        phone: pocPhone,
        email: pocEmail || hrEmail,
        escalationName: escalationName || undefined,
        escalationPhone: escalationPhone || undefined,
      },
      opening: {
        driveCode: `GOG-DRV-${driveNum}`,
        roleTitle: roleTitle || 'Software Engineer',
        department: 'Engineering',
        ctcTotalLpa,
        ctcBaseLpa,
        jobType,
        workMode,
        locations: [hqCity],
        openPositions,
        minCgpa,
        allowedBranches: branchesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        maxBacklogs: 0,
        graduationYear: 2026,
        requiredSkills: ['Problem Solving', 'Core CS', 'Communication'],
        rounds: rounds.length > 0 ? rounds : ['GOG Screening Test', 'Technical Interview', 'HR Discussion'],
        registrationDeadline,
        driveDate,
        status: 'Active',
      },
    };

    onSubmitDrive(newDrive);
    onClose();
  };

  const preview = computeInitialChecks();
  const inputCls =
    'w-full bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2A2A2A] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-[#34D562]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-[#0A0A0A] w-full max-w-2xl rounded-xl border border-slate-200 dark:border-[#222222] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#222222] flex items-center justify-between bg-slate-50 dark:bg-[#050505]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 dark:bg-[#34D562] text-white dark:text-[#030303] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Employer &amp; Placement Drive Registration
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Company identity remains masked from TPOs &amp; Students until Admin reveal or registration.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#1A1A1A] hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-slate-200 dark:border-[#222222] bg-slate-50/60 dark:bg-[#080808] grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {[
            { num: 1, label: 'Company Details' },
            { num: 2, label: '6-Pt Verification' },
            { num: 3, label: 'PoC (Admin Only)' },
            { num: 4, label: 'Opening Details' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num as 1 | 2 | 3 | 4)}
              className={`px-3 py-2 rounded-md font-semibold text-left border transition-colors cursor-pointer ${
                step === s.num
                  ? 'bg-emerald-50 dark:bg-[#34D562]/15 text-emerald-700 dark:text-[#34D562] border-emerald-300 dark:border-[#34D562]/45'
                  : step > s.num
                  ? 'bg-slate-100 dark:bg-[#111827] text-slate-800 dark:text-slate-200 border-slate-300 dark:border-[#2A2A2A]'
                  : 'bg-white dark:bg-[#050505] text-slate-500 border-slate-200 dark:border-[#1A1A1A]'
              }`}
            >
              {s.num}. {s.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-sm">
          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Brand / Display Name *
                </label>
                <input
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g., Postman India"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Registered Legal Name *
                </label>
                <input
                  required
                  value={legalName}
                  onChange={(e) => setLegalName(e.target.value)}
                  placeholder="e.g., Postman Software Pvt. Ltd."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Industry Sector</label>
                <input
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Official Website</label>
                <input
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Company Size</label>
                <select
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className={inputCls}
                >
                  <option>10–50 employees</option>
                  <option>50–200 employees</option>
                  <option>200–500 employees</option>
                  <option>500–2,000 employees</option>
                  <option>2,000+ employees</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">HQ City</label>
                <input
                  value={hqCity}
                  onChange={(e) => setHqCity(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Company Overview</label>
                <textarea
                  rows={3}
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  placeholder="Brief engineering & product overview..."
                  className={inputCls}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-[#050B08] border border-emerald-200 dark:border-[#0B3D1F] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#34D562]" />
                  <span>
                    Projected Verification Tier:{' '}
                    <strong className="uppercase text-emerald-700 dark:text-[#34D562]">{preview.badge} Badge</strong> ({preview.score}/6
                    checks)
                  </span>
                </div>
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  Final sign-off by GOG Admin
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    CIN (Corporate Identification No.) *
                  </label>
                  <input
                    required
                    value={cin}
                    onChange={(e) => setCin(e.target.value.toUpperCase())}
                    placeholder="U72900KA2018PTC112345"
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    GSTIN (15-char) *
                  </label>
                  <input
                    required
                    value={gst}
                    onChange={(e) => setGst(e.target.value.toUpperCase())}
                    placeholder="29AABCU9603R1ZM"
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Employee Count (LinkedIn / Portal) *
                  </label>
                  <input
                    required
                    value={employeeCount}
                    onChange={(e) => setEmployeeCount(e.target.value)}
                    placeholder="e.g., 640"
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Headcount Source
                  </label>
                  <select
                    value={employeeSource}
                    onChange={(e) =>
                      setEmployeeSource(
                        e.target.value as 'LinkedIn' | 'EPFO' | 'AmbitionBox' | 'Self-Declared'
                      )
                    }
                    className={inputCls}
                  >
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="EPFO">EPFO</option>
                    <option value="AmbitionBox">AmbitionBox</option>
                    <option value="Self-Declared">Self-Declared</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    HR Mail (Official Company Domain) *
                  </label>
                  <input
                    required
                    type="email"
                    value={hrEmail}
                    onChange={(e) => setHrEmail(e.target.value)}
                    placeholder="talent@company.com"
                    className={`${inputCls} font-mono`}
                  />
                  {hrEmail && !isCorporateDomain && (
                    <span className="text-xs text-rose-400 mt-1 block">
                      Free webmail domain detected — will be flagged during badge audit.
                    </span>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Years of Establishment *
                  </label>
                  <input
                    required
                    type="number"
                    min={0}
                    value={yearsOfEstablishment}
                    onChange={(e) => setYearsOfEstablishment(Number(e.target.value))}
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Real Office Location (Full Street Address) *
                  </label>
                  <input
                    required
                    value={realOfficeLocation}
                    onChange={(e) => setRealOfficeLocation(e.target.value)}
                    placeholder="Building, Street, Area, City, PIN"
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/35 text-amber-800 dark:text-amber-200 flex items-center gap-2.5 text-xs">
                <Lock className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  <strong>Strict Privacy Guarantee:</strong> Company PoC details are visible
                  ONLY to GOG Founders &amp; Placement Head (Admin). Hidden from Managers, TPOs, and Students.
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">PoC Full Name *</label>
                  <input
                    required
                    value={pocName}
                    onChange={(e) => setPocName(e.target.value)}
                    placeholder="e.g., Ankit Verma"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Designation *</label>
                  <input
                    required
                    value={pocDesignation}
                    onChange={(e) => setPocDesignation(e.target.value)}
                    placeholder="e.g., Lead Technical Recruiter"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Direct Phone *</label>
                  <input
                    required
                    value={pocPhone}
                    onChange={(e) => setPocPhone(e.target.value)}
                    placeholder="+91 98..."
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">PoC Email *</label>
                  <input
                    required
                    type="email"
                    value={pocEmail}
                    onChange={(e) => setPocEmail(e.target.value)}
                    placeholder="ankit@company.com"
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Escalation Contact Name
                  </label>
                  <input
                    value={escalationName}
                    onChange={(e) => setEscalationName(e.target.value)}
                    placeholder="Optional"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Escalation Phone
                  </label>
                  <input
                    value={escalationPhone}
                    onChange={(e) => setEscalationPhone(e.target.value)}
                    placeholder="Optional"
                    className={`${inputCls} font-mono`}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Job Role / Opening Title *
                </label>
                <input
                  required
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="e.g., Software Engineer — Backend"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Total CTC (LPA) *</label>
                <input
                  required
                  type="number"
                  step="0.5"
                  value={ctcTotalLpa}
                  onChange={(e) => setCtcTotalLpa(Number(e.target.value))}
                  className={`${inputCls} font-mono`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Fixed Base (LPA) *</label>
                <input
                  required
                  type="number"
                  step="0.5"
                  value={ctcBaseLpa}
                  onChange={(e) => setCtcBaseLpa(Number(e.target.value))}
                  className={`${inputCls} font-mono`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Job Type</label>
                <select
                  value={jobType}
                  onChange={(e) =>
                    setJobType(e.target.value as 'Full-Time' | 'Intern + PPO' | 'Internship')
                  }
                  className={inputCls}
                >
                  <option>Full-Time</option>
                  <option>Intern + PPO</option>
                  <option>Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Work Mode</label>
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
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Open Positions</label>
                <input
                  type="number"
                  min={1}
                  value={openPositions}
                  onChange={(e) => setOpenPositions(Number(e.target.value))}
                  className={`${inputCls} font-mono`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Min CGPA</label>
                <input
                  type="number"
                  step="0.1"
                  max={10}
                  value={minCgpa}
                  onChange={(e) => setMinCgpa(Number(e.target.value))}
                  className={`${inputCls} font-mono`}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Allowed Branches (comma-separated)
                </label>
                <input
                  value={branchesText}
                  onChange={(e) => setBranchesText(e.target.value)}
                  className={`${inputCls} font-mono`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Registration Deadline
                </label>
                <input
                  type="date"
                  value={registrationDeadline}
                  onChange={(e) => setRegistrationDeadline(e.target.value)}
                  className={`${inputCls} font-mono`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Drive Date</label>
                <input
                  type="date"
                  value={driveDate}
                  onChange={(e) => setDriveDate(e.target.value)}
                  className={`${inputCls} font-mono`}
                />
              </div>

              {/* Interactive Hiring Workflow Builder */}
              <div className="sm:col-span-2 pt-3 border-t border-slate-200 dark:border-[#222222] space-y-3">
                <label className="block text-xs font-semibold text-amber-700 dark:text-[#E5C158] uppercase tracking-wider">
                  Hiring Workflow / Selection Rounds *
                </label>
                <div className="flex gap-2">
                  <input
                    value={newRoundInput}
                    onChange={(e) => setNewRoundInput(e.target.value)}
                    placeholder="e.g., DSA & System Design Round"
                    className={`${inputCls} flex-1`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newRoundInput.trim()) return;
                      setRounds((prev) => [...prev, newRoundInput.trim()]);
                      setNewRoundInput('');
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-[#1A2030] hover:bg-slate-200 dark:hover:bg-[#232B40] border border-slate-300 dark:border-[#2D364C] text-xs font-semibold text-slate-800 dark:text-white cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D562]" /> Add Stage
                  </button>
                </div>

                {/* Arrow-wise Live Preview */}
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090B10] border border-slate-200 dark:border-[#262E40] flex flex-wrap items-center gap-2">
                  {rounds.map((r, idx) => (
                    <React.Fragment key={`${r}-${idx}`}>
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-[#141821] border border-slate-200 dark:border-[#2D364C] text-xs text-slate-800 dark:text-white">
                        <span className="font-mono font-bold text-amber-700 dark:text-[#F3D27A]">{idx + 1}.</span>
                        <span>{r}</span>
                        {rounds.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setRounds((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 cursor-pointer ml-1"
                            title="Remove stage"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                      {idx < rounds.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-amber-600 dark:text-[#D4AF37] shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-[#222222] flex items-center justify-between">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : s))}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-[#333333] text-slate-700 dark:text-slate-300 font-semibold disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-[#1A1A1A] cursor-pointer"
            >
              Previous
            </button>
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s < 4 ? ((s + 1) as 1 | 2 | 3 | 4) : s))}
                className="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-[#1A1A1A] dark:hover:bg-[#262626] border border-slate-900 dark:border-[#333333] text-white font-semibold cursor-pointer"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28a74b] text-white dark:text-[#030303] font-bold cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" /> Register Company &amp; Publish Drive
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
