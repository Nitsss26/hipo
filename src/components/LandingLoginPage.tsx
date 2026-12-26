import React, { useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, GraduationCap, Lock, Moon, Sun, UserPlus } from 'lucide-react';
import type { UserAccount } from '../types/portal';
import { HipoBrandLockup } from './Badges';

export interface RecruiterRegistrationPayload {
  recruiterName: string;
  companyName: string;
  legalName: string;
  sector: string;
  hrEmail: string;
  password: string;
  roleTitle: string;
  ctcTotalLpa: number;
  jobType: 'Full-Time' | 'Intern + PPO' | 'Internship';
}

export interface TpoRegistrationPayload {
  collegeName: string;
  collegeCode: string;
  city: string;
  tpoName: string;
  email: string;
  password: string;
}

interface LandingLoginPageProps {
  users: UserAccount[];
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLogin: (user: UserAccount) => void;
  onRegisterRecruiter?: (payload: RecruiterRegistrationPayload) => void;
  onRegisterTpo?: (payload: TpoRegistrationPayload) => void;
}

export const LandingLoginPage: React.FC<LandingLoginPageProps> = ({
  users,
  darkMode,
  onToggleDarkMode,
  onLogin,
  onRegisterRecruiter,
  onRegisterTpo,
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [regType, setRegType] = useState<'recruiter' | 'tpo'>('recruiter');
  const [regSuccess, setRegSuccess] = useState('');

  // Recruiter registration form
  const [recruiterName, setRecruiterName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [legalName, setLegalName] = useState('');
  const [sector, setSector] = useState('Enterprise SaaS');
  const [hrEmail, setHrEmail] = useState('');
  const [recPassword, setRecPassword] = useState('password123');
  const [roleTitle, setRoleTitle] = useState('Software Engineer');
  const [ctcTotalLpa, setCtcTotalLpa] = useState(12);
  const [jobType, setJobType] = useState<'Full-Time' | 'Intern + PPO' | 'Internship'>('Intern + PPO');

  // TPO registration form
  const [collegeName, setCollegeName] = useState('');
  const [collegeCode, setCollegeCode] = useState('');
  const [city, setCity] = useState('Indore');
  const [tpoName, setTpoName] = useState('');
  const [tpoEmail, setTpoEmail] = useState('');
  const [tpoPassword, setTpoPassword] = useState('password123');

  const [email, setEmail] = useState('admin@gog.edu');
  const [password, setPassword] = useState('password123');
  const [selectedDemoId, setSelectedDemoId] = useState(users[0]?.id || '');
  const [error, setError] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSent(false);
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      setError('Invalid email or password. Please check your credentials.');
      return;
    }
    if (found.status !== 'Active') {
      setError(`This account is currently ${found.status}. Please contact GoG support.`);
      return;
    }
    onLogin(found);
  };

  const handleDemoSelect = (userId: string) => {
    setSelectedDemoId(userId);
    const u = users.find((x) => x.id === userId);
    if (u) {
      setEmail(u.email);
      setPassword(u.password);
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B11] text-slate-900 dark:text-slate-100 flex flex-col relative overflow-hidden">
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[640px] h-[640px] rounded-full bg-emerald-500/[0.06] dark:bg-emerald-500/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 w-[520px] h-[520px] rounded-full bg-amber-500/[0.05] dark:bg-amber-500/[0.04] blur-3xl"
      />

      {/* Clean Top Bar */}
      <header className="relative z-10 h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0D111A]/90 backdrop-blur-md px-6 lg:px-14 flex items-center justify-between shrink-0">
        <HipoBrandLockup />

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131823] hover:bg-slate-50 dark:hover:bg-[#19202E] text-xs font-medium text-slate-700 dark:text-slate-200 shadow-2xs cursor-pointer"
          aria-label="Toggle theme"
        >
          {darkMode ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" /> Light Mode
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-slate-600" /> Dark Mode
            </>
          )}
        </button>
      </header>

      {/* Airy, Spacious Split Layout */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-16 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Crisp Institutional Intro + Partnered Campuses */}
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/30 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            Geeks of Gurukul · Campus Placement Suite
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-[1.12] tracking-tight">
            Hackathons, Internships &amp; Placements,{' '}
            <span className="text-emerald-600 dark:text-emerald-400">Built on Trust.</span>
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            A single, structured channel connecting verified employers, partnered college placement
            cells, and students from application to offer.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-sm text-slate-700 dark:text-slate-200">
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-[#111622]/80 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/80 dark:border-emerald-500/30 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="font-semibold text-slate-900 dark:text-white text-xs">6-Point Verification</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Gold &amp; Silver verified employers with Admin masking gates.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-[#111622]/80 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
              <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200/80 dark:border-amber-500/30 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="font-semibold text-slate-900 dark:text-white text-xs">College-Wise Control</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Multi-TPO rosters, OM tracking &amp; backlog verification.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-[#111622]/80 border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200/80 dark:border-emerald-500/30 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="font-semibold text-slate-900 dark:text-white text-xs">Proctored Assessments</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Saved student profiles, live schedules &amp; offer roadmaps.
              </p>
            </div>
          </div>

          {/* Partnered Campuses Infinite Left-to-Right Marquee (Login Page Only) */}
          <div className="pt-3 space-y-2.5 overflow-hidden">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Partnered Universities &amp; Institutes
            </div>
            <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="animate-marquee-ltr gap-3">
                {[...Array(2)].flatMap((_, dupIdx) =>
                  [
                    { name: 'Acropolis', src: '/colleges/acropolis.png' },
                    { name: 'CDGI', src: '/colleges/cdgi.jpg' },
                    { name: 'SVVV', src: '/colleges/svvv.png' },
                    { name: 'MGI', src: '/colleges/mgi.png' },
                    { name: 'SGSU', src: '/colleges/sgsu.png' },
                    { name: 'Oriental University', src: '/colleges/oriental.png' },
                    { name: 'SAGE University', src: '/colleges/sage-indore.png' },
                    { name: 'Bansal Group', src: '/colleges/bgi.png' },
                    { name: 'Centurion University', src: '/colleges/centurion.png' },
                    { name: 'Barkatullah University (BU Bhopal)', src: '/colleges/bu-bhopal.png' },
                    { name: 'Assam Don Bosco University', src: '/colleges/adbu.png' },
                    { name: 'Millennium Group of Institutions', src: '/colleges/millennium.jpg' },
                    { name: 'Truba Group of Institutes', src: '/colleges/truba.png' },
                    { name: 'SAM Global University', src: '/colleges/sam-global.png' },
                    { name: 'SIRT · SAGE Group', src: '/colleges/sirt-sage.png' },
                  ].map((c) => (
                    <div
                      key={`${dupIdx}-${c.name}`}
                      title={c.name}
                      className="h-14 w-28 shrink-0 rounded-xl bg-white border border-slate-200/80 dark:border-slate-800 px-2.5 py-2 flex items-center justify-center shadow-2xs"
                    >
                      <img src={c.src} alt={c.name} className="max-h-full max-w-full object-contain" />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Clean Sign-In / Register Card */}
        <div className="lg:col-span-5 max-w-lg w-full mx-auto lg:ml-auto">
          <div className="bg-white dark:bg-[#111622] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-7 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.12)] dark:shadow-2xl space-y-5">
            {/* Sign In | Register Switcher */}
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex bg-slate-100 dark:bg-[#0B0F17] p-1 rounded-xl border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setRegSuccess('');
                  }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    setError('');
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    authTab === 'register'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5 text-emerald-600" /> Register
                </button>
              </div>
              <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-[#171D2B] border border-slate-200 dark:border-slate-700/80 flex items-center justify-center text-emerald-600 dark:text-amber-400">
                <Lock className="w-4 h-4" />
              </div>
            </div>

            {regSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-medium">
                {regSuccess}
              </div>
            )}

            {authTab === 'register' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegType('recruiter')}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                      regType === 'recruiter'
                        ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" /> Recruiter / Company
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegType('tpo')}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                      regType === 'tpo'
                        ? 'bg-sky-50 dark:bg-sky-500/15 border-sky-500 text-sky-800 dark:text-sky-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" /> College TPO
                  </button>
                </div>

                {regType === 'recruiter' ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!companyName.trim() || !hrEmail.trim()) return;
                      onRegisterRecruiter?.({
                        recruiterName: recruiterName.trim() || 'HR Recruiter',
                        companyName: companyName.trim(),
                        legalName: legalName.trim() || `${companyName.trim()} Pvt. Ltd.`,
                        sector,
                        hrEmail: hrEmail.trim(),
                        password: recPassword || 'password123',
                        roleTitle: roleTitle.trim() || 'Software Engineer',
                        ctcTotalLpa: Number(ctcTotalLpa) || 12,
                        jobType,
                      });
                      setRegSuccess(
                        `Company & opportunity submitted for Admin verification. You can now sign in with ${hrEmail.trim()}.`
                      );
                      setEmail(hrEmail.trim());
                      setPassword(recPassword || 'password123');
                      setAuthTab('login');
                    }}
                    className="space-y-3 text-xs"
                  >
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Company Name *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <input
                        value={recruiterName}
                        onChange={(e) => setRecruiterName(e.target.value)}
                        placeholder="HR / Recruiter Name *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <input
                        required
                        type="email"
                        value={hrEmail}
                        onChange={(e) => setHrEmail(e.target.value)}
                        placeholder="Official HR Email *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono"
                      />
                      <input
                        required
                        type="password"
                        value={recPassword}
                        onChange={(e) => setRecPassword(e.target.value)}
                        placeholder="Password *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <input
                        required
                        value={roleTitle}
                        onChange={(e) => setRoleTitle(e.target.value)}
                        placeholder="Opening Role *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <div className="flex gap-1.5">
                        <input
                          type="number"
                          step="0.5"
                          value={ctcTotalLpa}
                          onChange={(e) => setCtcTotalLpa(Number(e.target.value))}
                          placeholder="CTC LPA"
                          className="w-20 bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-2 text-xs font-mono"
                        />
                        <select
                          value={jobType}
                          onChange={(e) =>
                            setJobType(e.target.value as 'Full-Time' | 'Intern + PPO' | 'Internship')
                          }
                          className="flex-1 bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-2 text-xs"
                        >
                          <option>Intern + PPO</option>
                          <option>Full-Time</option>
                          <option>Internship</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Register Recruiter &amp; Submit Opportunity for Admin Approval
                    </button>
                  </form>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!collegeName.trim() || !collegeCode.trim() || !tpoName.trim() || !tpoEmail.trim())
                        return;
                      onRegisterTpo?.({
                        collegeName: collegeName.trim(),
                        collegeCode: collegeCode.trim().toUpperCase(),
                        city: city.trim(),
                        tpoName: tpoName.trim(),
                        email: tpoEmail.trim(),
                        password: tpoPassword || 'password123',
                      });
                      setRegSuccess(
                        `College TPO account created for ${collegeName.trim()}. Sign in with ${tpoEmail.trim()}.`
                      );
                      setEmail(tpoEmail.trim());
                      setPassword(tpoPassword || 'password123');
                      setAuthTab('login');
                    }}
                    className="space-y-3 text-xs"
                  >
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        required
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        placeholder="College Name *"
                        className="col-span-2 w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <input
                        required
                        value={collegeCode}
                        onChange={(e) => setCollegeCode(e.target.value.toUpperCase())}
                        placeholder="College Code *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono"
                      />
                      <input
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <input
                        required
                        value={tpoName}
                        onChange={(e) => setTpoName(e.target.value)}
                        placeholder="Mandatory TPO Name *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <input
                        required
                        type="email"
                        value={tpoEmail}
                        onChange={(e) => setTpoEmail(e.target.value)}
                        placeholder="TPO Email *"
                        className="w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono"
                      />
                      <input
                        required
                        type="password"
                        value={tpoPassword}
                        onChange={(e) => setTpoPassword(e.target.value)}
                        placeholder="Password *"
                        className="col-span-2 w-full bg-slate-50/70 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Register College TPO Account
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Sign in to HIPO
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Enter your institutional or employer credentials
                  </p>
                </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-300 text-xs">
                  {error}
                </div>
              )}
              {forgotSent && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs">
                  Password reset instructions sent to <span className="font-mono">{email}</span>.
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setError('');
                    setEmail(e.target.value);
                  }}
                  placeholder="name@institution.edu"
                  className="w-full bg-slate-50/60 dark:bg-[#0B0F17] text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white dark:focus:bg-[#0B0F17] focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 transition-all"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotSent(true)}
                    className="text-xs font-medium text-emerald-700 dark:text-amber-300 hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => {
                    setError('');
                    setPassword(e.target.value);
                  }}
                  className="w-full bg-slate-50/60 dark:bg-[#0B0F17] text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white dark:focus:bg-[#0B0F17] focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-sm font-semibold shadow-sm shadow-emerald-600/20 cursor-pointer"
              >
                Sign In <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Clean Demo Account Selector (No cluttered grid) */}
            <div className="pt-4 border-t border-slate-200 dark:border-[#232938] space-y-2">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Quick Demo Account (fills credentials above)
              </label>
              <div className="flex items-center gap-2 min-w-0">
                <select
                  value={selectedDemoId}
                  onChange={(e) => handleDemoSelect(e.target.value)}
                  className="min-w-0 w-full flex-1 bg-slate-50/70 dark:bg-[#0B0F17] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-medium truncate focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600"
                >
                  {users.map((u) => {
                    const roleDisplay =
                      u.role === 'manager'
                        ? u.subRole === 'OM' || u.subRole === 'Operation Manager'
                          ? 'OPERATION MANAGER'
                          : 'HEAD OF INSTITUTE'
                        : u.role.toUpperCase();
                    return (
                      <option key={u.id} value={u.id}>
                        {roleDisplay} — {u.name} ({u.email})
                      </option>
                    );
                  })}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    const u = users.find((x) => x.id === selectedDemoId);
                    if (u) onLogin(u);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1A2030] hover:bg-slate-100 dark:hover:bg-[#232938] text-xs font-semibold text-slate-800 dark:text-white cursor-pointer shrink-0"
                >
                  Enter
                </button>
              </div>
            </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
