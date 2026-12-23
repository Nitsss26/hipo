'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Award,
  Bell,
  Building2,
  ClipboardCheck,
  Database,
  Download,
  Eye,
  EyeOff,
  FileCheck2,
  FileSpreadsheet,
  Filter,
  HardDrive,
  Layers,
  LayoutGrid,
  Lock,
  LogOut,
  Moon,
  Phone,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Table as TableIcon,
  Upload,
  UserCheck,
  UserCog,
  UserMinus,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  CURRENT_STUDENT_PROFILE,
  INITIAL_APPLICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BATCHES,
  INITIAL_DRIVES,
  INITIAL_NOTIFICATIONS,
  INITIAL_SCREENING_TESTS,
  INITIAL_STUDENT_ROSTER,
  INITIAL_TPO_PROFILE,
  INITIAL_UNMASK_REQUESTS,
  PARTNER_COLLEGES,
  SEEDED_USER_ACCOUNTS,
} from './data/seedData';
import type {
  AdminSubRole,
  ApplicationStatus,
  AuditLogEntry,
  CollegeStudentRecord,
  CompanyDrive,
  DriveBatch,
  ManagerSubRole,
  MaskLevel,
  PortalNotification,
  RemovalReasonCategory,
  Role,
  RolePermissions,
  ScreeningTest,
  StudentApplication,
  StudentProfile,
  TpoProfile,
  UnmaskRequest,
  UserAccount,
  VerificationBadge,
} from './types/portal';
import {
  canViewCompanyPoC,
  computeVerificationScore,
  exportToCsv,
  formatDateShort,
  getDisplayCompanyName,
  isCompanyNameVisible,
} from './utils/visibility';
import {
  ApplicationStatusPill,
  CollegeLogoBadge,
  GogLogo,
  HipoBrandLockup,
  MaskingStatusPill,
  RoleBadgePill,
  VerificationBadgePill,
} from './components/Badges';
import { DriveDetailDrawer } from './components/DriveDetailDrawer';
import { CompanyRegistrationModal } from './components/CompanyRegistrationModal';
import { ScreeningTestBuilderModal } from './components/ScreeningTestBuilderModal';
import { ScreeningTestRunnerModal } from './components/ScreeningTestRunnerModal';
import { TpoProfileModal } from './components/TpoProfileModal';
import { EnrollStudentModal, StudentDetailModal } from './components/StudentModal';
import { StudentDashboardView, TpoDashboardView } from './components/RoleDashboards';
import { CompanyDashboardView } from './components/CompanyDashboardView';
import { CollegeWiseSummaryView } from './components/CollegeWiseSummaryView';
import { LoginModal, UserManagementView } from './components/AuthAndUsersModal';
import { CsvImportModal } from './components/CsvImportModal';
import { LandingLoginPage } from './components/LandingLoginPage';
import { AdminGovernanceView } from './components/AdminGovernanceView';
import { TpoStudentRosterView } from './components/TpoStudentRosterView';
import { BatchManagementView } from './components/BatchManagementView';
import { loadLocalFallback, portalApi, saveLocalFallback } from './services/api';

type NavSection =
  | 'drives'
  | 'colleges'
  | 'governance'
  | 'batches'
  | 'roster'
  | 'verification'
  | 'poc'
  | 'students'
  | 'screening'
  | 'users'
  | 'audit';
type StorageMode = 'api' | 'local';

export function App() {
  const initialLocal = useMemo(() => loadLocalFallback(), []);

  const [role, setRole] = useState<Role>('admin');
  const [adminSubRole, setAdminSubRole] = useState<AdminSubRole>('Placement Head');
  const [managerSubRole, setManagerSubRole] = useState<ManagerSubRole>('OM');
  const [activeNav, setActiveNav] = useState<NavSection>('drives');
  const [drivesViewMode, setDrivesViewMode] = useState<'table' | 'cards'>('table');
  const [storageMode, setStorageMode] = useState<StorageMode>('api');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('hipo_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('hipo_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  const [drives, setDrives] = useState<CompanyDrive[]>(initialLocal.drives || INITIAL_DRIVES);
  const [applications, setApplications] = useState<StudentApplication[]>(
    initialLocal.applications || INITIAL_APPLICATIONS
  );
  const [screeningTests, setScreeningTests] = useState<ScreeningTest[]>(
    initialLocal.screeningTests || INITIAL_SCREENING_TESTS
  );
  const [tpoProfile, setTpoProfile] = useState<TpoProfile>(
    initialLocal.tpoProfile || INITIAL_TPO_PROFILE
  );
  const [colleges, setColleges] = useState<TpoProfile[]>(PARTNER_COLLEGES);
  const [batches, setBatches] = useState<DriveBatch[]>(INITIAL_BATCHES);
  const [studentRoster, setStudentRoster] = useState<CollegeStudentRecord[]>(
    INITIAL_STUDENT_ROSTER
  );
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('hipo_student_profile');
        if (saved) return JSON.parse(saved) as StudentProfile;
      } catch {
        // ignore storage parse error
      }
    }
    return CURRENT_STUDENT_PROFILE;
  });
  const [users, setUsers] = useState<UserAccount[]>(SEEDED_USER_ACCOUNTS);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [unmaskRequests, setUnmaskRequests] = useState<UnmaskRequest[]>(INITIAL_UNMASK_REQUESTS);
  const [notifications, setNotifications] = useState<PortalNotification[]>(INITIAL_NOTIFICATIONS);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showCsvImportModal, setShowCsvImportModal] = useState(false);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(
    initialLocal.auditLogs || INITIAL_AUDIT_LOGS
  );
  const [backendOnline, setBackendOnline] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [badgeFilter, setBadgeFilter] = useState<'all' | VerificationBadge>('all');
  const [studentStatusFilter, setStudentStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [studentCollegeFilter, setStudentCollegeFilter] = useState<string>('all');
  const [studentDriveFilter, setStudentDriveFilter] = useState<string>('all');

  const [selectedDriveId, setSelectedDriveId] = useState<string | null>(null);
  const [drawerInitialTab, setDrawerInitialTab] = useState<
    'opening' | 'verification' | 'poc' | 'pipeline' | 'screening'
  >('opening');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [testBuilderDriveId, setTestBuilderDriveId] = useState<string | null>(null);
  const [showTestBuilder, setShowTestBuilder] = useState(false);
  const [activeTestRunner, setActiveTestRunner] = useState<{
    testId: string;
    driveId: string;
  } | null>(null);
  const [showTpoModal, setShowTpoModal] = useState(false);
  const [showEnrollStudentModal, setShowEnrollStudentModal] = useState(false);
  const [selectedStudentApp, setSelectedStudentApp] = useState<StudentApplication | null>(null);

  const [inlineRemovingAppId, setInlineRemovingAppId] = useState<string | null>(null);
  const [inlineRemovalReason, setInlineRemovalReason] = useState('');

  const syncFromBackend = async () => {
    const { data, backendOnline: online } = await portalApi.bootstrap();
    setDrives(data.drives);
    setApplications(data.applications);
    setScreeningTests(data.screeningTests);
    setTpoProfile(data.tpoProfile);
    setAuditLogs(data.auditLogs);
    setBackendOnline(online);
  };

  const switchStorageMode = async (mode: StorageMode) => {
    setStorageMode(mode);
    if (mode === 'api') {
      await syncFromBackend();
    } else {
      const local = loadLocalFallback();
      setDrives(local.drives);
      setApplications(local.applications);
      setScreeningTests(local.screeningTests);
      setTpoProfile(local.tpoProfile);
      setAuditLogs(local.auditLogs);
    }
  };

  useEffect(() => {
    syncFromBackend();
  }, []);

  useEffect(() => {
    saveLocalFallback({ drives, applications, screeningTests, tpoProfile, auditLogs });
  }, [drives, applications, screeningTests, tpoProfile, auditLogs]);

  const buildAuditEntry = (
    action: string,
    target: string,
    details: string,
    actorName?: string
  ): AuditLogEntry => ({
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorRole: role,
    actorName:
      actorName ||
      (role === 'admin'
        ? `Vikramaditya Rao (${adminSubRole})`
        : role === 'manager'
        ? `Sneha Iyer (${managerSubRole})`
        : role === 'tpo'
        ? `${tpoProfile.tpoName} (TPO)`
        : role === 'company'
        ? 'Employer HR'
        : CURRENT_STUDENT_PROFILE.name),
    action,
    target,
    details,
  });

  const pushNotification = (targetRole: Role | 'all', title: string, message: string) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        targetRole,
        title,
        message,
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const handleLoginUser = (user: UserAccount) => {
    setCurrentUser(user);
    setRole(user.role);
    setActiveNav('drives');
    if (user.role === 'tpo' && user.collegeCode) {
      const col = colleges.find((c) => c.collegeCode === user.collegeCode);
      if (col) setTpoProfile(col);
    }
    if (user.role === 'admin' && (user.subRole === 'Founder' || user.subRole === 'Placement Head')) {
      setAdminSubRole(user.subRole);
    }
    if (
      user.role === 'manager' &&
      (user.subRole === 'AD' || user.subRole === 'HoI' || user.subRole === 'OM')
    ) {
      setManagerSubRole(user.subRole);
    }
  };

  const handleToggleTpoDisplay = async (driveId: string) => {
    const target = drives.find((d) => d.id === driveId);
    if (!target) return;
    const next = !target.isDisplayedToTpo;
    const nextLevel: MaskLevel = next ? (target.maskLevel > 0 ? target.maskLevel : 1) : 0;
    const log = buildAuditEntry(
      next ? 'Enabled TPO Visibility (Level 1)' : 'Masked Company from TPO (Level 0)',
      `${target.opening.driveCode} (${target.company.brandName})`,
      next
        ? 'Admin explicitly revealed company identity to college TPOs.'
        : 'Admin masked company identity from college TPOs.'
    );
    setDrives((prev) =>
      prev.map((d) =>
        d.id === driveId ? { ...d, isDisplayedToTpo: next, maskLevel: nextLevel } : d
      )
    );
    setAuditLogs((prev) => [log, ...prev]);
    if (next) {
      pushNotification(
        'tpo',
        `Company Revealed · ${target.opening.driveCode}`,
        `${target.company.brandName} is now visible to TPOs.`
      );
    }
    if (storageMode === 'api') {
      const ok = await portalApi.toggleDriveVisibility(driveId, next, log);
      setBackendOnline(ok);
    }
  };

  const handleSetMaskLevel = async (driveId: string, level: MaskLevel) => {
    const target = drives.find((d) => d.id === driveId);
    if (!target) return;
    const isDisplayedToTpo = level >= 1;
    const log = buildAuditEntry(
      `Set Masking Level ${level}`,
      `${target.opening.driveCode} (${target.company.brandName})`,
      `Masking level updated from Level ${target.maskLevel} to Level ${level}.`
    );
    setDrives((prev) =>
      prev.map((d) =>
        d.id === driveId ? { ...d, maskLevel: level, isDisplayedToTpo } : d
      )
    );
    setAuditLogs((prev) => [log, ...prev]);
    if (storageMode === 'api') {
      const ok = await portalApi.toggleDriveVisibility(driveId, isDisplayedToTpo, log);
      setBackendOnline(ok);
    }
  };

  const handleRequestUnmask = async (driveId: string, reason: string) => {
    if (!currentUser) return;
    const isOM =
      role === 'manager' &&
      (currentUser.subRole === 'Operation Manager' || currentUser.subRole === 'OM');
    const allowed =
      (role === 'tpo' || (role === 'manager' && !isOM)) &&
      (currentUser.permissions?.canRequestUnmask ?? true);
    if (!allowed) return;

    const target = drives.find((d) => d.id === driveId);
    if (!target) return;
    const roleLabel = currentUser.subRole || role.toUpperCase();
    const req: UnmaskRequest = {
      id: `unmask-${Date.now()}`,
      driveId,
      driveCode: target.opening.driveCode,
      requestedBy: `${currentUser.name} (${roleLabel})`,
      reason,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    const log = buildAuditEntry(
      'Requested Company Unmask',
      `${target.opening.driveCode}`,
      `${req.requestedBy} requested Admin unmask: ${reason}`
    );
    const notif = {
      id: `notif-${Date.now()}`,
      targetRole: 'admin' as const,
      title: `Unmask Request · ${target.opening.driveCode}`,
      message: `${req.requestedBy} requested TPO unmask: ${reason}`,
      read: false,
      createdAt: new Date().toISOString(),
    };

    setUnmaskRequests((prev) => [req, ...prev]);
    setNotifications((prev) => [notif, ...prev]);
    setAuditLogs((prev) => [log, ...prev]);

    if (backendOnline) {
      await fetch('/api/unmask-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          driveId,
          reason,
          requesterRole: role,
          requesterSubRole: currentUser.subRole,
          requesterName: currentUser.name,
          request: req,
          notification: notif,
          auditLog: log,
        }),
      }).catch(() => {});
    }
  };

  const handleResolveUnmaskRequest = async (reqId: string, approve: boolean) => {
    const req = unmaskRequests.find((r) => r.id === reqId);
    if (!req) return;
    setUnmaskRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: approve ? 'Approved' : 'Rejected' } : r))
    );
    if (approve) {
      await handleSetMaskLevel(req.driveId, 1);
    } else {
      const log = buildAuditEntry(
        'Rejected Unmask Request',
        req.driveCode,
        `Admin rejected unmask request from ${req.requestedBy}.`
      );
      setAuditLogs((prev) => [log, ...prev]);
      if (backendOnline) {
        await fetch('/api/unmask-requests', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reqId, approve: false, actorRole: role, auditLog: log }),
        }).catch(() => {});
      }
      return;
    }
    if (backendOnline) {
      await fetch('/api/unmask-requests', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reqId, approve: true, actorRole: role }),
      }).catch(() => {});
    }
  };

  const handleToggleVerificationCheck = async (
    driveId: string,
    checkKey: keyof CompanyDrive['verification']['checks']
  ) => {
    const target = drives.find((d) => d.id === driveId);
    if (!target) return;
    const nextChecks = {
      ...target.verification.checks,
      [checkKey]: !target.verification.checks[checkKey],
    };
    const { score, recommendedBadge } = computeVerificationScore(nextChecks);
    const updatedVerification = {
      ...target.verification,
      checks: nextChecks,
      score,
      badge: recommendedBadge,
      lastAuditedBy: `Admin (${adminSubRole})`,
    };
    setDrives((prev) =>
      prev.map((d) => (d.id === driveId ? { ...d, verification: updatedVerification } : d))
    );
    if (storageMode === 'api') {
      const ok = await portalApi.updateDriveVerification(driveId, updatedVerification);
      setBackendOnline(ok);
    }
  };

  const handleUpdateBadge = async (driveId: string, badge: VerificationBadge, notes: string) => {
    const target = drives.find((d) => d.id === driveId);
    if (!target) return;
    const updatedVerification = {
      ...target.verification,
      badge,
      auditNotes: notes,
      lastAuditedBy: `Admin (${adminSubRole})`,
    };
    const log = buildAuditEntry(
      `Assigned ${badge.toUpperCase()} Verification Badge`,
      target.company.legalName,
      notes || `Badge updated to ${badge}.`
    );
    setDrives((prev) =>
      prev.map((d) => (d.id === driveId ? { ...d, verification: updatedVerification } : d))
    );
    setAuditLogs((prev) => [log, ...prev]);
    if (storageMode === 'api') {
      const ok = await portalApi.updateDriveVerification(driveId, updatedVerification, log);
      setBackendOnline(ok);
    }
  };

  const handleToggleRoleVisibility = (
    driveId: string,
    target: 'manager' | 'om' | 'tpo' | 'students'
  ) => {
    const drive = drives.find((d) => d.id === driveId);
    if (!drive) return;
    setDrives((prev) =>
      prev.map((d) => {
        if (d.id !== driveId) return d;
        if (target === 'manager') return { ...d, visibleToManager: d.visibleToManager === false };
        if (target === 'om') return { ...d, visibleToOm: !d.visibleToOm };
        if (target === 'tpo') {
          const next = !d.isDisplayedToTpo;
          return { ...d, isDisplayedToTpo: next, maskLevel: next ? Math.max(d.maskLevel, 1) as MaskLevel : 0 };
        }
        return { ...d, revealOnStudentRegistration: !d.revealOnStudentRegistration };
      })
    );
    const log = buildAuditEntry(
      `Admin Toggled ${target.toUpperCase()} Visibility`,
      `${drive.opening.driveCode} (${drive.company.brandName})`,
      `Updated ${target} visibility permission.`
    );
    setAuditLogs((prev) => [log, ...prev]);
  };

  const handleRegisterStudent = async (driveId: string, profileSnapshot?: StudentProfile) => {
    const activeProfile = profileSnapshot || studentProfile;
    const already = applications.some(
      (a) => a.driveId === driveId && a.studentId === activeProfile.id
    );
    if (already) return;
    const drive = drives.find((d) => d.id === driveId);
    const newApp: StudentApplication = {
      id: `app-${Date.now()}`,
      driveId,
      studentId: activeProfile.id,
      studentName: activeProfile.name,
      fatherName: activeProfile.fatherName,
      rollNo: activeProfile.rollNo,
      collegeName: activeProfile.collegeName,
      branch: activeProfile.branch,
      semester: activeProfile.semester,
      cgpa: activeProfile.cgpa,
      hasActiveBacklogs: activeProfile.hasActiveBacklogs,
      backlogs: activeProfile.backlogs,
      backlogVerifiedByTpo: activeProfile.backlogVerifiedByTpo,
      graduationYear: activeProfile.graduationYear,
      email: activeProfile.email,
      phone: activeProfile.phone,
      skills: activeProfile.skills,
      passportPhotoUrl: activeProfile.passportPhotoUrl,
      marksheet10Name: activeProfile.marksheet10Name,
      marksheet12Name: activeProfile.marksheet12Name,
      lastSemResultName: activeProfile.lastSemResultName,
      status: 'Registered',
      registeredAt: new Date().toISOString(),
    };
    const log = buildAuditEntry(
      'Student Registered & Company Revealed',
      `${activeProfile.name} · ${drive?.opening.driveCode || driveId}`,
      `Student completed registration; company identity (${drive?.company.brandName || ''}) unlocked.`
    );
    setApplications((prev) => [newApp, ...prev]);
    setAuditLogs((prev) => [log, ...prev]);
    if (storageMode === 'api') {
      const ok = await portalApi.registerStudent(newApp, log);
      setBackendOnline(ok);
    }
  };

  const handleEnrollStudent = async (newApp: StudentApplication) => {
    const drive = drives.find((d) => d.id === newApp.driveId);
    const log = buildAuditEntry(
      'Enrolled Student in Drive',
      `${newApp.studentName} (${newApp.rollNo}) · ${drive?.opening.driveCode || newApp.driveId}`,
      `Branch: ${newApp.branch}, CGPA: ${newApp.cgpa}.`
    );
    setApplications((prev) => [newApp, ...prev]);
    setAuditLogs((prev) => [log, ...prev]);
    if (storageMode === 'api') {
      const ok = await portalApi.registerStudent(newApp, log);
      setBackendOnline(ok);
    }
  };

  const handleUpdateStudentStatus = async (appId: string, newStatus: ApplicationStatus) => {
    const app = applications.find((a) => a.id === appId);
    if (!app) return;
    const drive = drives.find((d) => d.id === app.driveId);
    const log = buildAuditEntry(
      `Updated Candidate Stage to ${newStatus}`,
      `${app.studentName} (${app.rollNo})`,
      `Stage updated from ${app.status} to ${newStatus}.`
    );
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: newStatus } : a))
    );
    setAuditLogs((prev) => [log, ...prev]);
    if (newStatus === 'Shortlisted') {
      const compLabel = drive?.company.brandName || drive?.maskedAlias || 'Hiring Partner';
      pushNotification(
        'tpo',
        `Shortlist Published · ${drive?.opening.driveCode || ''}`,
        `${app.studentName} (${app.collegeName}) has been shortlisted by ${compLabel}.`
      );
      pushNotification(
        'student',
        `You are Shortlisted! · ${compLabel}`,
        `Congratulations ${app.studentName}! You have been shortlisted for ${drive?.opening.roleTitle || 'the drive'}.`
      );
    }
    if (storageMode === 'api') {
      const ok = await portalApi.updateApplicationStatus(appId, newStatus, app.screeningScore, log);
      setBackendOnline(ok);
    }
  };

  const handleRemoveStudentByTpo = async (
    applicationId: string,
    category: RemovalReasonCategory,
    reason: string
  ) => {
    if (!tpoProfile.tpoName.trim()) {
      setShowTpoModal(true);
      return;
    }
    const app = applications.find((a) => a.id === applicationId);
    if (!app) return;
    const removalRecord = {
      tpoName: tpoProfile.tpoName,
      collegeName: tpoProfile.collegeName,
      category,
      reason,
      removedAt: new Date().toISOString(),
    };
    const log = buildAuditEntry(
      'Removed Student from Drive',
      `${app.studentName} (${app.rollNo})`,
      `[${category}] ${reason}`
    );
    setApplications((prev) =>
      prev.map((a) =>
        a.id === applicationId
          ? { ...a, status: 'Removed by TPO', removedByTpo: removalRecord }
          : a
      )
    );
    setAuditLogs((prev) => [log, ...prev]);
    pushNotification(
      'student',
      'Application Removed by TPO',
      `${tpoProfile.tpoName} removed your application (${category}): ${reason}`
    );
    if (storageMode === 'api') {
      const ok = await portalApi.tpoRemoveStudent(applicationId, removalRecord, log);
      setBackendOnline(ok);
    }
  };

  const handleSaveScreeningTest = async (test: ScreeningTest) => {
    const drive = drives.find((d) => d.id === test.driveId);
    const log = buildAuditEntry(
      'Published Screening Test',
      `${drive?.opening.driveCode || test.driveId} · ${test.title}`,
      `Created by ${test.createdByName} (${test.questions.length} questions, ${test.durationMinutes} mins).`
    );
    setScreeningTests((prev) => [test, ...prev.filter((t) => t.driveId !== test.driveId)]);
    setDrives((prev) =>
      prev.map((d) => (d.id === test.driveId ? { ...d, screeningTestId: test.id } : d))
    );
    setAuditLogs((prev) => [log, ...prev]);
    if (storageMode === 'api') {
      const ok = await portalApi.saveScreeningTest(test, log);
      setBackendOnline(ok);
    }
  };

  const handleCompleteTest = async (
    driveId: string,
    scorePct: number,
    passed: boolean,
    proctoring?: {
      totalViolations: number;
      tabWarnings: number;
      voiceWarnings: number;
      fullscreenWarnings: number;
      violationLogs: string[];
    }
  ) => {
    const app = applications.find(
      (a) => a.driveId === driveId && a.studentId === studentProfile.id
    );
    if (!app) return;
    const newStatus: ApplicationStatus = passed ? 'Screening Passed' : 'Screening Failed';
    const drive = drives.find((d) => d.id === driveId);
    const warningsSummary = proctoring
      ? ` · Proctoring Warnings: ${proctoring.totalViolations} (Tab: ${proctoring.tabWarnings}, Voice dB: ${proctoring.voiceWarnings}, ExitFS: ${proctoring.fullscreenWarnings})`
      : '';
    const log = buildAuditEntry(
      passed ? 'Passed Screening Test' : 'Completed Screening Test',
      `${studentProfile.name} · ${drive?.opening.driveCode || driveId}`,
      `Scored ${scorePct}% (${passed ? 'Passed' : 'Below Cutoff'})${warningsSummary}.`
    );
    setApplications((prev) =>
      prev.map((a) =>
        a.id === app.id
          ? {
              ...a,
              screeningScore: scorePct,
              status: newStatus,
              ...(proctoring
                ? {
                    proctoringViolations: proctoring.totalViolations,
                    tabWarnings: proctoring.tabWarnings,
                    voiceWarnings: proctoring.voiceWarnings,
                    fullscreenWarnings: proctoring.fullscreenWarnings,
                    violationLogs: proctoring.violationLogs,
                  }
                : {}),
            }
          : a
      )
    );
    setAuditLogs((prev) => [log, ...prev]);
    if (storageMode === 'api') {
      const ok = await portalApi.updateApplicationStatus(
        app.id,
        newStatus,
        scorePct,
        log,
        proctoring
      );
      setBackendOnline(ok);
    }
  };

  const handleAddDrive = async (newDrive: CompanyDrive) => {
    const log = buildAuditEntry(
      'Registered New Company & Drive',
      `${newDrive.opening.driveCode} (${newDrive.company.brandName})`,
      `Initial verification tier: ${newDrive.verification.badge.toUpperCase()}. Masked from TPO & Students by default.`
    );
    setDrives((prev) => [newDrive, ...prev]);
    setAuditLogs((prev) => [log, ...prev]);
    if (storageMode === 'api') {
      const ok = await portalApi.createDrive(newDrive, log);
      setBackendOnline(ok);
    }
  };

  const handleResetDemo = async () => {
    const { data, backendOnline: online } = await portalApi.reset();
    setDrives(data.drives);
    setApplications(data.applications);
    setScreeningTests(data.screeningTests);
    setTpoProfile(data.tpoProfile);
    setAuditLogs(data.auditLogs);
    setBackendOnline(online);
    setSelectedDriveId(null);
  };

  const filteredDrives = useMemo(() => {
    return drives.filter((d) => {
      if (badgeFilter !== 'all' && d.verification.badge !== badgeFilter) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const visibleName = getDisplayCompanyName(
        d,
        role,
        applications,
        CURRENT_STUDENT_PROFILE.id,
        currentUser?.subRole
      ).toLowerCase();
      return (
        visibleName.includes(q) ||
        d.opening.roleTitle.toLowerCase().includes(q) ||
        d.opening.driveCode.toLowerCase().includes(q) ||
        d.company.sector.toLowerCase().includes(q)
      );
    });
  }, [drives, badgeFilter, searchQuery, role, applications]);

  const filteredApplications = useMemo(() => {
    return applications.filter((a) => {
      if (role === 'tpo' && a.collegeName !== tpoProfile.collegeName) return false;
      if (studentStatusFilter !== 'all' && a.status !== studentStatusFilter) return false;
      if (studentCollegeFilter !== 'all' && a.collegeName !== studentCollegeFilter) return false;
      if (studentDriveFilter !== 'all' && a.driveId !== studentDriveFilter) return false;
      return true;
    });
  }, [applications, role, tpoProfile.collegeName, studentStatusFilter, studentCollegeFilter, studentDriveFilter]);

  const selectedDrive = drives.find((d) => d.id === selectedDriveId) || null;
  const pocAllowed = canViewCompanyPoC(role);

  const goldCount = drives.filter((d) => d.verification.badge === 'gold').length;
  const maskedForTpoCount = drives.filter((d) => !d.isDisplayedToTpo).length;
  const totalRemovedByTpo = applications.filter((a) => a.status === 'Removed by TPO').length;

  const roleSummary: Record<Role, { title: string; subtitle: string; badge: string }> = {
    admin: {
      title: `Admin · ${adminSubRole}`,
      subtitle: 'Full visibility: Company PoC, Verification Audits, & TPO Masking Gate',
      badge: 'Full Access',
    },
    manager: {
      title:
        currentUser?.subRole === 'OM' || currentUser?.subRole === 'Operation Manager'
          ? 'Operation Manager'
          : 'Head of Institute',
      subtitle: 'Operations & Screening Test Authoring (Company PoC Restricted)',
      badge: 'PoC Masked',
    },
    tpo: {
      title: `TPO · ${tpoProfile.tpoName}`,
      subtitle: `${tpoProfile.collegeName} — Placement Overview & Student Management`,
      badge: 'Partner College',
    },
    student: {
      title: `Student · ${CURRENT_STUDENT_PROFILE.name}`,
      subtitle: `${CURRENT_STUDENT_PROFILE.rollNo} · Company names masked until registration`,
      badge: 'Candidate',
    },
    company: {
      title: 'Employer Portal',
      subtitle: 'Self-register drives, submit verification docs & build screening tests',
      badge: 'Recruiter',
    },
  };

  if (!currentUser) {
    return (
      <LandingLoginPage
        users={users}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onLogin={handleLoginUser}
        onRegisterRecruiter={(payload) => {
          const driveNum = 401 + drives.length;
          const driveId = `drv-${driveNum}`;
          const newDrive: CompanyDrive = {
            id: driveId,
            maskedAlias: `${payload.sector} Partner #GOG-${driveNum}`,
            maskLevel: 0,
            visibleToManager: false,
            visibleToOm: false,
            isDisplayedToTpo: false,
            revealOnStudentRegistration: true,
            approvalStatus: 'Pending',
            tpoApproved: false,
            submittedByRole: 'company',
            createdAt: new Date().toISOString(),
            company: {
              legalName: payload.legalName,
              brandName: payload.companyName,
              sector: payload.sector,
              website: '',
              companySize: '50–200 employees',
              hqCity: 'Indore',
              about: `${payload.companyName} (${payload.sector}) recruiter-submitted campus opportunity.`,
            },
            verification: {
              cin: 'Pending Admin Audit',
              gst: 'Pending Admin Audit',
              employeeCount: 'Pending',
              employeeSource: 'Self-Declared',
              hrEmail: payload.hrEmail,
              yearsOfEstablishment: 3,
              realOfficeLocation: 'Pending Admin Verification',
              checks: {
                cinVerified: false,
                gstVerified: false,
                employeeCountVerified: false,
                hrDomainVerified: true,
                establishmentVerified: true,
                officeLocationVerified: false,
              },
              score: 25,
              badge: 'none',
              lastAuditedBy: 'Pending Admin Review',
              auditNotes: 'Self-registered recruiter opportunity awaiting Admin verification & rollout.',
            },
            poc: {
              name: payload.recruiterName,
              designation: 'HR / Recruiter',
              phone: '+91 98000 00000',
              email: payload.hrEmail,
            },
            opening: {
              driveCode: `GOG-DRV-${driveNum}`,
              roleTitle: payload.roleTitle,
              department: 'Engineering',
              ctcTotalLpa: payload.ctcTotalLpa,
              ctcBaseLpa: Math.round(payload.ctcTotalLpa * 0.85 * 10) / 10,
              jobType: payload.jobType,
              workMode: 'Hybrid',
              locations: ['Indore', 'Bengaluru'],
              openPositions: 10,
              minCgpa: 7.0,
              allowedBranches: ['CSE', 'IT', 'ECE'],
              maxBacklogs: 0,
              graduationYear: 2026,
              requiredSkills: ['Problem Solving', 'Core CS'],
              rounds: ['Proctored Screening Test', 'Technical Interview', 'HR Round'],
              registrationDeadline: '2026-12-30',
              driveDate: '2027-01-08',
              status: 'Upcoming',
            },
          };
          const newUser: UserAccount = {
            id: `usr-comp-${Date.now()}`,
            name: payload.recruiterName,
            email: payload.hrEmail,
            password: payload.password,
            role: 'company',
            subRole: 'Recruiter',
            status: 'Active',
            companyId: driveId,
          };
          setDrives((prev) => [newDrive, ...prev]);
          setUsers((prev) => [...prev, newUser]);
          pushNotification(
            'admin',
            `New Recruiter Opportunity · ${newDrive.opening.driveCode}`,
            `${payload.companyName} submitted "${payload.roleTitle}" for Admin verification and rollout.`
          );
          const log = buildAuditEntry(
            'Recruiter Self-Registered Opportunity',
            `${newDrive.opening.driveCode} (${payload.companyName})`,
            `Submitted by ${payload.recruiterName}; awaiting Admin approval.`,
            payload.recruiterName
          );
          setAuditLogs((prev) => [log, ...prev]);
        }}
        onRegisterTpo={(payload) => {
          const newCollege: TpoProfile = {
            tpoName: payload.tpoName,
            designation: 'Training & Placement Officer',
            collegeName: payload.collegeName,
            collegeCode: payload.collegeCode,
            collegeLogoColor: '#0284C7',
            email: payload.email,
            phone: '+91 98000 00000',
            city: payload.city,
          };
          const newTpoUser: UserAccount = {
            id: `usr-tpo-${Date.now()}`,
            name: payload.tpoName,
            email: payload.email,
            password: payload.password,
            role: 'tpo',
            subRole: 'Lead TPO',
            status: 'Active',
            collegeCode: payload.collegeCode,
            assignedColleges: [payload.collegeCode],
            permissions: {
              canAddStudents: true,
              canRemoveStudents: true,
              canVerifyBacklogs: true,
              canRequestUnmask: true,
              canViewUnmaskedCompanies: false,
              canExportReports: true,
            },
          };
          setColleges((prev) => [...prev, newCollege]);
          setUsers((prev) => [...prev, newTpoUser]);
          pushNotification(
            'admin',
            `New College TPO Registered · ${payload.collegeCode}`,
            `${payload.tpoName} registered ${payload.collegeName}.`
          );
        }}
      />
    );
  }

  const managerColleges =
    role === 'manager' && currentUser.assignedColleges?.length
      ? colleges.filter((c) => currentUser.assignedColleges!.includes(c.collegeCode))
      : colleges;

  const navItems: {
    id: NavSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'drives',
      label:
        role === 'tpo'
          ? 'TPO Dashboard'
          : role === 'student'
          ? 'Student Dashboard'
          : role === 'company'
          ? 'Company Drives'
          : 'Placement Drives',
      icon: Building2,
    },
    ...(role === 'admin' || role === 'manager'
      ? [{ id: 'colleges' as NavSection, label: 'College Dashboards', icon: LayoutGrid }]
      : []),
    ...(role === 'admin'
      ? [{ id: 'governance' as NavSection, label: 'Colleges & TPOs', icon: UserCheck }]
      : []),
    ...(role === 'admin' || role === 'manager' || role === 'company'
      ? [{ id: 'batches' as NavSection, label: 'Drive Batches', icon: Layers }]
      : []),
    ...(role === 'tpo'
      ? [{ id: 'roster' as NavSection, label: 'Student Roster & CSV', icon: FileSpreadsheet }]
      : []),
    ...(role === 'admin' || role === 'manager'
      ? [{ id: 'verification' as NavSection, label: 'Verification & Badges', icon: ShieldCheck }]
      : []),
    ...(role === 'admin' || role === 'company'
      ? [{ id: 'poc' as NavSection, label: 'PoC Directory', icon: Phone }]
      : []),
    ...(role !== 'student'
      ? [
          {
            id: 'students' as NavSection,
            label: role === 'company' ? 'Applicants' : 'Students & Status',
            icon: Users,
          },
        ]
      : []),
    { id: 'screening', label: 'Screening Tests', icon: ClipboardCheck },
    ...(role === 'admin'
      ? [{ id: 'users' as NavSection, label: 'Users & Roles', icon: UserCog }]
      : []),
    ...(role === 'admin' || role === 'manager'
      ? [{ id: 'audit' as NavSection, label: 'Audit Log', icon: Activity }]
      : []),
  ];

  return (
    <div className="h-screen overflow-hidden flex bg-[#F8FAFC] dark:bg-[#080B11] text-slate-900 dark:text-slate-100">
      {/* Left Institutional Sidebar (Fixed height, Sign Out always visible) */}
      <aside className="w-64 h-screen bg-white dark:bg-[#0D111A] text-slate-700 dark:text-slate-200 flex flex-col shrink-0 border-r border-slate-200/80 dark:border-slate-800/80">
        <div className="px-4 py-4 border-b border-slate-200/80 dark:border-slate-800/80 shrink-0">
          <HipoBrandLockup compact />
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 text-[13.5px] font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl cursor-pointer text-left ${
                  active
                    ? 'bg-emerald-50/90 dark:bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 font-semibold shadow-2xs ring-1 ring-emerald-200/80 dark:ring-emerald-500/25'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                <span className="whitespace-nowrap truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Signed-In User Footer (Always pinned at bottom of viewport) */}
        <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0A0D14] space-y-3 shrink-0">
          <div className="p-3 rounded-xl bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 shadow-2xs space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                {currentUser.name}
              </span>
              <RoleBadgePill role={currentUser.role} subRole={currentUser.subRole} compact />
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
              {currentUser.email}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setCurrentUser(null)}
              className="flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#111622] hover:bg-slate-100 dark:hover:bg-slate-800/70 shadow-2xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Sign Out
            </button>
            <button
              onClick={handleResetDemo}
              className="flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#111622] hover:bg-slate-100 dark:hover:bg-slate-800/70 shadow-2xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Context Header */}
        <header className="h-16 bg-white/95 dark:bg-[#0D111A]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-7 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3.5 min-w-0">
            {role === 'tpo' && (
              <CollegeLogoBadge
                collegeCode={tpoProfile.collegeCode}
                color={tpoProfile.collegeLogoColor}
                logoUrl={tpoProfile.logoUrl}
                className="w-10 h-10"
              />
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <h1 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  {roleSummary[role].title}
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-mono font-medium uppercase rounded bg-amber-50 dark:bg-[#141923] text-amber-800 dark:text-[#F3D27A] border border-amber-200 dark:border-[#D4AF37]/30">
                  {roleSummary[role].badge}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {roleSummary[role].subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="p-2 rounded-lg border border-slate-200 dark:border-[#1E222A] bg-slate-50 dark:bg-[#0B0D10] hover:bg-slate-100 dark:hover:bg-[#141820] text-slate-700 dark:text-slate-200 cursor-pointer"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifDropdown((v) => !v)}
                className="relative p-2 rounded-lg border border-slate-200 dark:border-[#1E222A] bg-white dark:bg-[#0B0D10] hover:bg-slate-50 dark:hover:bg-[#141820] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {notifications.filter((n) => !n.read && (n.targetRole === 'all' || n.targetRole === role)).length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-[#050505] text-[10px] font-bold flex items-center justify-center">
                    {notifications.filter((n) => !n.read && (n.targetRole === 'all' || n.targetRole === role)).length}
                  </span>
                )}
              </button>
              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#0B0D10] border border-slate-200 dark:border-[#1E222A] rounded-xl shadow-2xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-200 dark:border-[#1E222A] flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-900 dark:text-white">Notifications</span>
                    <button
                      onClick={() =>
                        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
                      }
                      className="text-emerald-600 dark:text-[#34D562] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-[#1A1E26]">
                    {notifications
                      .filter((n) => n.targetRole === 'all' || n.targetRole === role)
                      .map((n) => (
                        <div key={n.id} className="p-3.5 text-xs space-y-1 hover:bg-slate-50 dark:hover:bg-[#11151E]">
                          <div className="font-semibold text-slate-900 dark:text-white">{n.title}</div>
                          <div className="text-slate-600 dark:text-slate-400">{n.message}</div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setShowLoginModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-[#1E222A] bg-white dark:bg-[#0B0D10] hover:bg-slate-50 dark:hover:bg-[#141820] text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Switch User
            </button>

            {/* Explicit Storage Mode Switcher: Local Storage vs Backend API */}
            <div className="hidden md:flex items-center bg-slate-100 dark:bg-[#090B10] border border-slate-200 dark:border-[#1E2430] rounded-lg p-0.5 text-xs">
              <button
                onClick={() => switchStorageMode('local')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium cursor-pointer transition-colors ${
                  storageMode === 'local'
                    ? 'bg-white dark:bg-[#1E2430] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <HardDrive className="w-3.5 h-3.5" /> Local Storage
              </button>
              <button
                onClick={() => switchStorageMode('api')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium cursor-pointer transition-colors ${
                  storageMode === 'api'
                    ? 'bg-emerald-50 dark:bg-[#34D562]/15 text-emerald-700 dark:text-[#34D562] shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                {storageMode === 'api'
                  ? backendOnline
                    ? 'API Connected'
                    : 'API (Fallback)'
                  : 'Backend API'}
              </button>
            </div>

            {(role === 'company' || role === 'admin') && (
              <button
                onClick={() => {
                  setTestBuilderDriveId(drives[0]?.id || null);
                  setShowTestBuilder(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-amber-300 dark:border-[#262E3D] bg-amber-50 dark:bg-[#141821] hover:bg-amber-100 dark:hover:bg-[#1B202C] text-xs font-semibold text-amber-900 dark:text-white cursor-pointer transition-colors"
              >
                <ClipboardCheck className="w-4 h-4 text-amber-600 dark:text-[#D4AF37]" />
                Create Test
              </button>
            )}
            {role === 'admin' && (
              <button
                onClick={() => setShowRegisterModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Register Company
              </button>
            )}
          </div>
        </header>

        {/* RBAC Privacy Notice Strip */}
        {!canViewCompanyPoC(role) && (
          <div className="px-6 py-2 bg-slate-50 dark:bg-[#10131A] border-b border-slate-200 dark:border-[#1E2430] text-slate-700 dark:text-slate-300 text-xs flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>
                {role === 'manager'
                  ? `RBAC Active (${managerSubRole}): Full operations & screening test access. Company PoC Details are restricted to Admin only.`
                  : role === 'tpo'
                  ? 'Anti-Bypass Masking Active: Masked company names reveal only after Admin display toggle or student registration. Company PoC contacts remain private.'
                  : 'Candidate Privacy Mode: Company names are masked until you register for a drive.'}
              </span>
            </div>
            <span className="font-mono text-[11px] text-amber-700 dark:text-amber-300 hidden sm:inline">
              HIPO-RBAC
            </span>
          </div>
        )}

        {/* Main Scroll Area */}
        <main className="flex-1 overflow-y-auto p-7 space-y-7">
          {/* Role-Specific Dashboard Views on 'drives' tab */}
          {activeNav === 'drives' && role === 'tpo' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#10131A] border border-[#1E2430] rounded-xl px-4 py-3">
                <span className="text-xs font-medium text-slate-400">
                  Switch Partnered College TPO View:
                </span>
                <div className="flex flex-wrap gap-2">
                  {colleges.map((col) => (
                    <button
                      key={col.collegeCode}
                      onClick={() => setTpoProfile(col)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
                        tpoProfile.collegeCode === col.collegeCode
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                          : 'bg-white dark:bg-[#111622] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {col.collegeCode}
                    </button>
                  ))}
                </div>
              </div>
              <TpoDashboardView
                tpoProfile={tpoProfile}
                drives={drives.filter((d) => d.approvalStatus !== 'Pending' && d.approvalStatus !== 'Rejected')}
                applications={applications.filter((a) => a.collegeName === tpoProfile.collegeName)}
                screeningTests={screeningTests}
                onInspectDrive={(id) => setSelectedDriveId(id)}
                onVerifyDriveForStudents={(driveId) => {
                  const target = drives.find((d) => d.id === driveId);
                  setDrives((prev) =>
                    prev.map((d) => (d.id === driveId ? { ...d, tpoApproved: !d.tpoApproved } : d))
                  );
                  if (target && !target.tpoApproved) {
                    pushNotification(
                      'student',
                      `New Drive Released by TPO · ${target.opening.driveCode}`,
                      `${target.maskedAlias} (${target.opening.roleTitle} · ₹${target.opening.ctcTotalLpa} LPA) is now open for registration.`
                    );
                  }
                }}
                onRemoveStudent={handleRemoveStudentByTpo}
                onEditTpoProfile={() => setShowTpoModal(true)}
                onSelectStudent={(app) => setSelectedStudentApp(app)}
              />
            </div>
          )}

          {activeNav === 'colleges' && (role === 'admin' || role === 'manager') && (
            <CollegeWiseSummaryView
              colleges={managerColleges}
              drives={drives}
              applications={applications}
              onInspectDrive={(id) => setSelectedDriveId(id)}
              onRemoveStudent={handleRemoveStudentByTpo}
              onEditTpoProfile={() => setShowTpoModal(true)}
              onSelectStudent={(app) => setSelectedStudentApp(app)}
            />
          )}

          {activeNav === 'governance' && role === 'admin' && (
            <AdminGovernanceView
              colleges={colleges}
              managers={users.filter((u) => u.role === 'manager')}
              allUsers={users}
              onCreateCollegeAndTpo={(newCol, pwd) => {
                setColleges((prev) => [...prev, newCol]);
                const newTpoUser: UserAccount = {
                  id: `usr-tpo-${Date.now()}`,
                  name: newCol.tpoName,
                  email: newCol.email,
                  password: pwd,
                  role: 'tpo',
                  subRole: 'Lead TPO',
                  status: 'Active',
                  collegeCode: newCol.collegeCode,
                  assignedColleges: [newCol.collegeCode],
                  permissions: {
                    canAddStudents: true,
                    canRemoveStudents: true,
                    canVerifyBacklogs: true,
                    canRequestUnmask: true,
                    canViewUnmaskedCompanies: false,
                    canExportReports: true,
                  },
                };
                setUsers((prev) => [...prev, newTpoUser]);
                const log = buildAuditEntry(
                  'Created College & TPO Account',
                  `${newCol.collegeName} (${newCol.collegeCode})`,
                  `Mandatory TPO: ${newCol.tpoName} (${newCol.email}).`
                );
                setAuditLogs((prev) => [log, ...prev]);
              }}
              onAddCollegeStaff={(newStaff) => {
                setUsers((prev) => [...prev, newStaff]);
                const log = buildAuditEntry(
                  'Added College TPO/OM Staff',
                  `${newStaff.name} (${newStaff.collegeCode})`,
                  `Role: ${newStaff.role.toUpperCase()} · ${newStaff.subRole || ''}`
                );
                setAuditLogs((prev) => [log, ...prev]);
              }}
              onToggleManagerCollege={(managerId, collegeCode) => {
                setUsers((prev) =>
                  prev.map((u) => {
                    if (u.id !== managerId) return u;
                    const curr = u.assignedColleges || [];
                    const next = curr.includes(collegeCode)
                      ? curr.filter((c) => c !== collegeCode)
                      : [...curr, collegeCode];
                    return { ...u, assignedColleges: next };
                  })
                );
              }}
              onToggleUserPermission={(userId, key) => {
                setUsers((prev) =>
                  prev.map((u) => {
                    if (u.id !== userId) return u;
                    const isOM =
                      u.role === 'manager' &&
                      (u.subRole === 'Operation Manager' || u.subRole === 'OM');
                    if (isOM && key === 'canRequestUnmask') return u;
                    const curr: RolePermissions = u.permissions || {
                      canAddStudents: true,
                      canRemoveStudents: u.role === 'tpo',
                      canVerifyBacklogs: true,
                      canRequestUnmask: !isOM && (u.role === 'tpo' || u.role === 'manager'),
                      canViewUnmaskedCompanies: u.role === 'manager' && !isOM,
                      canExportReports: true,
                    };
                    return { ...u, permissions: { ...curr, [key]: !curr[key] } };
                  })
                );
              }}
              onToggleUserStatus={(userId) => {
                setUsers((prev) =>
                  prev.map((u) =>
                    u.id === userId
                      ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' }
                      : u
                  )
                );
              }}
            />
          )}

          {activeNav === 'batches' &&
            (role === 'admin' || role === 'manager' || role === 'company') && (
              <BatchManagementView
                drives={drives}
                batches={batches}
                colleges={managerColleges}
                onCreateBatch={(b) => {
                  setBatches((prev) => [b, ...prev]);
                  const log = buildAuditEntry(
                    'Created Drive Batch',
                    b.batchName,
                    `Target colleges: ${b.targetColleges.join(', ')} (${b.driveDate}).`
                  );
                  setAuditLogs((prev) => [log, ...prev]);
                }}
                onUpdateBatchStatus={(batchId, status) => {
                  setBatches((prev) =>
                    prev.map((b) => (b.id === batchId ? { ...b, status } : b))
                  );
                }}
              />
            )}

          {activeNav === 'roster' && role === 'tpo' && (
            <TpoStudentRosterView
              tpoProfile={tpoProfile}
              roster={studentRoster}
              drives={drives}
              applications={applications}
              onAddStudentToRoster={(st) => {
                setStudentRoster((prev) => [st, ...prev]);
              }}
              onBulkAddToRoster={(sts) => {
                setStudentRoster((prev) => [...sts, ...prev]);
                const log = buildAuditEntry(
                  'Bulk Uploaded College Student Roster',
                  `${sts.length} students`,
                  `Uploaded to ${tpoProfile.collegeName}.`
                );
                setAuditLogs((prev) => [log, ...prev]);
              }}
              onVerifyStudentBacklogs={(studentId) => {
                setStudentRoster((prev) =>
                  prev.map((s) =>
                    s.id === studentId
                      ? {
                          ...s,
                          backlogVerifiedByTpo: !s.backlogVerifiedByTpo,
                          backlogVerifiedByName: tpoProfile.tpoName,
                        }
                      : s
                  )
                );
              }}
              onBlacklistStudent={(studentId, reason) => {
                setStudentRoster((prev) =>
                  prev.map((s) =>
                    s.id === studentId
                      ? { ...s, blacklisted: !s.blacklisted, blacklistReason: reason }
                      : s
                  )
                );
              }}
              onNominateStudentToDrive={(st, driveId) => {
                const newApp: StudentApplication = {
                  id: `app-nom-${Date.now()}`,
                  driveId,
                  studentId: st.id,
                  studentName: st.name,
                  rollNo: st.rollNo,
                  collegeName: st.collegeName,
                  branch: st.branch,
                  cgpa: st.cgpa,
                  backlogs: st.backlogs,
                  graduationYear: st.graduationYear,
                  email: st.email,
                  phone: st.phone,
                  skills: st.skills,
                  status: 'Registered',
                  appliedBy: 'TPO',
                  registeredAt: new Date().toISOString(),
                };
                setApplications((prev) => [newApp, ...prev]);
                const drive = drives.find((d) => d.id === driveId);
                const log = buildAuditEntry(
                  'TPO Nominated Student to Drive',
                  `${st.name} (${st.rollNo}) · ${drive?.opening.driveCode || driveId}`,
                  `Applied by ${tpoProfile.tpoName}.`
                );
                setAuditLogs((prev) => [log, ...prev]);
              }}
            />
          )}

          {activeNav === 'drives' && role === 'student' && (
            <StudentDashboardView
              student={studentProfile}
              drives={drives}
              applications={applications}
              screeningTests={screeningTests}
              onRegisterDrive={handleRegisterStudent}
              onUpdateStudentProfile={(updated) => {
                setStudentProfile(updated);
                if (typeof window !== 'undefined') {
                  localStorage.setItem('hipo_student_profile', JSON.stringify(updated));
                }
              }}
              onInspectDrive={(id) => setSelectedDriveId(id)}
              onOpenTestRunner={(testId, driveId) => setActiveTestRunner({ testId, driveId })}
            />
          )}

          {activeNav === 'drives' && role === 'company' && (
            <CompanyDashboardView
              recruiterName={currentUser.name}
              recruiterEmail={currentUser.email}
              myDrives={drives.filter(
                (d) =>
                  d.id === currentUser.companyId ||
                  d.poc.email.toLowerCase() === currentUser.email.toLowerCase()
              )}
              colleges={colleges}
              applications={applications}
              existingTotalDrives={drives.length}
              onCreateDrive={(newDrive) => {
                setDrives((prev) => [newDrive, ...prev]);
                pushNotification(
                  'admin',
                  `New Recruiter Opportunity · ${newDrive.opening.driveCode}`,
                  `${newDrive.company.brandName} submitted "${newDrive.opening.roleTitle}" for Admin approval.`
                );
                const log = buildAuditEntry(
                  'Recruiter Submitted New Drive',
                  `${newDrive.opening.driveCode} (${newDrive.company.brandName})`,
                  `CTC ₹${newDrive.opening.ctcTotalLpa} LPA · Pending Admin rollout.`,
                  currentUser.name
                );
                setAuditLogs((prev) => [log, ...prev]);
              }}
              onInspectDrive={(id) => setSelectedDriveId(id)}
              onUpdateApplicationStatus={handleUpdateStudentStatus}
            />
          )}

          {activeNav === 'drives' && role !== 'tpo' && role !== 'student' && role !== 'company' && (
            <>
              {/* Admin / Manager / Company Metrics Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-gradient-to-br from-emerald-50/70 via-white to-white dark:from-emerald-500/10 dark:via-[#111622] dark:to-[#111622] border border-emerald-200/70 dark:border-slate-800 border-t-4 border-t-emerald-500 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow">
                  <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Active Placement Drives</div>
                  <div className="text-2xl font-bold text-slate-950 dark:text-white tabular-nums mt-1.5">
                    {drives.length}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {drives.filter((d) => d.opening.status === 'Active').length} currently accepting
                  </div>
                </div>
                <div className="bg-gradient-to-br from-indigo-50/70 via-white to-white dark:from-indigo-500/10 dark:via-[#111622] dark:to-[#111622] border border-indigo-200/70 dark:border-slate-800 border-t-4 border-t-indigo-500 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow">
                  <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">Confidential to TPO</div>
                  <div className="text-2xl font-bold text-indigo-700 dark:text-indigo-300 tabular-nums mt-1.5">
                    {maskedForTpoCount} / {drives.length}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Admin controls TPO reveal
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-50/70 via-white to-white dark:from-amber-500/10 dark:via-[#111622] dark:to-[#111622] border border-amber-200/70 dark:border-slate-800 border-t-4 border-t-amber-500 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow">
                  <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">Gold Verified Employers</div>
                  <div className="text-2xl font-bold text-amber-700 dark:text-amber-300 tabular-nums mt-1.5">
                    {goldCount}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    CIN, GST, Domain &amp; Office
                  </div>
                </div>
                <div className="bg-gradient-to-br from-sky-50/70 via-white to-white dark:from-sky-500/10 dark:via-[#111622] dark:to-[#111622] border border-sky-200/70 dark:border-slate-800 border-t-4 border-t-sky-500 rounded-2xl p-5 shadow-xs hover:shadow-md transition-shadow">
                  <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">Student Applications</div>
                  <div className="text-2xl font-bold text-sky-700 dark:text-sky-300 tabular-nums mt-1.5">
                    {applications.length}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {totalRemovedByTpo} removed by TPO with reason
                  </div>
                </div>
              </div>

              <section className="space-y-4">
                <div className="bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
                  <div className="relative flex-1 min-w-[240px] max-w-md">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search drive code, role, sector, or company..."
                      className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50/70 dark:bg-[#0B0F17] text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() =>
                        exportToCsv(
                          'gog-drives.csv',
                          ['Drive Code', 'Company', 'Role', 'CTC LPA', 'Badge', 'TPO Visible'],
                          filteredDrives.map((d) => [
                            d.opening.driveCode,
                            getDisplayCompanyName(d, role, applications, CURRENT_STUDENT_PROFILE.id),
                            d.opening.roleTitle,
                            d.opening.ctcTotalLpa,
                            d.verification.badge,
                            d.isDisplayedToTpo ? 'Yes' : 'No',
                          ])
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B0F17] hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-2xs cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Export CSV
                    </button>
                    <div className="flex items-center gap-1.5 text-xs">
                      <Filter className="w-4 h-4 text-slate-400 mr-1" />
                      {(['all', 'gold', 'silver', 'none'] as const).map((b) => (
                        <button
                          key={b}
                          onClick={() => setBadgeFilter(b)}
                          className={`px-3 py-1.5 rounded-xl font-medium border cursor-pointer ${
                            badgeFilter === b
                              ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-600 dark:border-emerald-500 font-semibold shadow-2xs'
                              : 'bg-white dark:bg-[#0B0F17] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {b === 'all'
                            ? 'All'
                            : b === 'gold'
                            ? 'Gold'
                            : b === 'silver'
                            ? 'Silver'
                            : 'No Badge'}
                        </button>
                      ))}
                    </div>

                    <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

                    <div className="flex items-center bg-slate-100 dark:bg-[#0B0F17] border border-slate-200/80 dark:border-slate-800 rounded-xl p-1">
                      <button
                        onClick={() => setDrivesViewMode('table')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                          drivesViewMode === 'table'
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <TableIcon className="w-3.5 h-3.5" /> Table
                      </button>
                      <button
                        onClick={() => setDrivesViewMode('cards')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                          drivesViewMode === 'cards'
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <LayoutGrid className="w-3.5 h-3.5" /> Cards
                      </button>
                    </div>
                  </div>
                </div>

                {drivesViewMode === 'table' ? (
                  <div className="bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                            <th className="py-3.5 px-5 whitespace-nowrap">Drive</th>
                            <th className="py-3.5 px-5">Company &amp; Role</th>
                            <th className="py-3.5 px-5 whitespace-nowrap">CTC</th>
                            <th className="py-3.5 px-5 whitespace-nowrap">Verification</th>
                            <th className="py-3.5 px-5 whitespace-nowrap">TPO Visibility</th>
                            <th className="py-3.5 px-5 whitespace-nowrap text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 text-sm">
                          {filteredDrives.map((drive) => {
                            const displayName = getDisplayCompanyName(
                              drive,
                              role,
                              applications,
                              CURRENT_STUDENT_PROFILE.id,
                              currentUser.subRole
                            );
                            const driveApps = applications.filter((a) => a.driveId === drive.id);

                            return (
                              <tr
                                key={drive.id}
                                onClick={() => setSelectedDriveId(drive.id)}
                                className="hover:bg-slate-50 dark:hover:bg-[#141821] transition-colors cursor-pointer"
                              >
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <div className="font-mono text-xs font-semibold text-emerald-700 dark:text-[#34D562]">
                                    {drive.opening.driveCode}
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    {driveApps.length} Students
                                  </div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="font-semibold text-slate-900 dark:text-white">{displayName}</div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    {drive.opening.roleTitle}
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap font-mono font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
                                  ₹{drive.opening.ctcTotalLpa} LPA
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <VerificationBadgePill badge={drive.verification.badge} />
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <MaskingStatusPill
                                    masked={!drive.isDisplayedToTpo}
                                    label={drive.isDisplayedToTpo ? 'Shown to TPO' : 'Masked to TPO'}
                                  />
                                </td>
                                <td
                                  className="py-3.5 px-4 whitespace-nowrap text-right space-x-2"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {role === 'admin' && drive.approvalStatus === 'Pending' && (
                                    <button
                                      onClick={() => {
                                        setDrives((prev) =>
                                          prev.map((d) =>
                                            d.id === drive.id
                                              ? { ...d, approvalStatus: 'Approved', opening: { ...d.opening, status: 'Active' } }
                                              : d
                                          )
                                        );
                                        pushNotification(
                                          'tpo',
                                          `New Drive Rolled Out · ${drive.opening.driveCode}`,
                                          `${drive.maskedAlias} (${drive.opening.roleTitle} · ₹${drive.opening.ctcTotalLpa} LPA) is ready for TPO verification.`
                                        );
                                        pushNotification(
                                          'manager',
                                          `New Drive Rolled Out · ${drive.opening.driveCode}`,
                                          `${drive.maskedAlias} (${drive.opening.roleTitle} · ₹${drive.opening.ctcTotalLpa} LPA) rolled out by Admin.`
                                        );
                                      }}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                                    >
                                      Approve &amp; Roll Out
                                    </button>
                                  )}
                                  {role === 'admin' && (
                                    <button
                                      onClick={() => handleToggleTpoDisplay(drive.id)}
                                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer ${
                                        drive.isDisplayedToTpo
                                          ? 'bg-slate-100 dark:bg-[#141821] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-[#262E3D] hover:bg-slate-200 dark:hover:bg-[#1B202C]'
                                          : 'bg-emerald-50 dark:bg-[#34D562]/15 text-emerald-700 dark:text-[#34D562] border-emerald-200 dark:border-[#34D562]/35 hover:bg-emerald-100 dark:hover:bg-[#34D562]/25'
                                      }`}
                                    >
                                      {drive.isDisplayedToTpo ? (
                                        <>
                                          <EyeOff className="w-3.5 h-3.5" /> Mask
                                        </>
                                      ) : (
                                        <>
                                          <Eye className="w-3.5 h-3.5" /> Show TPO
                                        </>
                                      )}
                                    </button>
                                  )}
                                  <button
                                    onClick={() => setSelectedDriveId(drive.id)}
                                    className="px-2.5 py-1 rounded-md text-xs font-medium border border-slate-300 dark:border-[#262E3D] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1B202C] cursor-pointer"
                                  >
                                    Inspect
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    {filteredDrives.map((drive) => {
                      const displayName = getDisplayCompanyName(
                        drive,
                        role,
                        applications,
                        CURRENT_STUDENT_PROFILE.id,
                        currentUser.subRole
                      );
                      const driveApps = applications.filter((a) => a.driveId === drive.id);

                      return (
                        <div
                          key={drive.id}
                          onClick={() => setSelectedDriveId(drive.id)}
                          className="bg-white dark:bg-[#10131A] border border-slate-200 dark:border-[#1E2430] hover:border-emerald-500/50 dark:hover:border-[#34D562]/40 rounded-xl p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors"
                        >
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#141821] px-2 py-0.5 rounded border border-slate-200 dark:border-[#262E3D]">
                                  {drive.opening.driveCode}
                                </span>
                                <MaskingStatusPill
                                  masked={!drive.isDisplayedToTpo}
                                  label={drive.isDisplayedToTpo ? 'Shown to TPO' : 'Masked to TPO'}
                                />
                              </div>
                              <VerificationBadgePill badge={drive.verification.badge} />
                            </div>

                            <div>
                              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{displayName}</h3>
                              <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                                {drive.opening.roleTitle} · {drive.company.sector}
                              </p>
                            </div>

                            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-200 dark:border-[#1E2430] text-xs">
                              <div>
                                <span className="text-slate-500 dark:text-slate-400 block">CTC Package</span>
                                <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                                  ₹{drive.opening.ctcTotalLpa} LPA
                                </span>
                              </div>
                              <div>
                                <span className="text-slate-500 dark:text-slate-400 block">Min CGPA</span>
                                <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                                  {drive.opening.minCgpa.toFixed(1)}
                                </span>
                              </div>
                              <div>
                                <span className="text-slate-500 dark:text-slate-400 block">Applicants</span>
                                <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                                  {driveApps.length} Students
                                </span>
                              </div>
                            </div>
                          </div>

                          <div
                            className="pt-3 border-t border-slate-200 dark:border-[#1E2430] flex items-center justify-between gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              Deadline: {formatDateShort(drive.opening.registrationDeadline)}
                            </span>
                            <div className="flex items-center gap-2">
                              {role === 'admin' && (
                                <button
                                  onClick={() => handleToggleTpoDisplay(drive.id)}
                                  className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-[#262E3D] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1B202C] cursor-pointer"
                                >
                                  {drive.isDisplayedToTpo ? 'Mask TPO' : 'Show TPO'}
                                </button>
                              )}
                              <button
                                onClick={() => setSelectedDriveId(drive.id)}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 dark:bg-[#1B202C] text-white hover:bg-slate-800 dark:hover:bg-[#252C3D] cursor-pointer"
                              >
                                Inspect Details
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </>
          )}

          {/* SECTION: VERIFICATION & BADGES */}
          {activeNav === 'verification' && (
            <section className="space-y-5">
              <div className="bg-white dark:bg-[#10131A] border border-slate-200 dark:border-[#1E2430] rounded-xl p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Rigorous Employer Verification Matrix
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Every employer is audited on CIN, GSTIN, LinkedIn/Portal Headcount, Corporate Domain
                  HR Mail, Years of Establishment, and Real Office Location.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 text-sm">
                  <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/5 flex items-start gap-3">
                    <Award className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-amber-900 dark:text-amber-300">Gold Badge</div>
                      <div className="text-amber-800/80 dark:text-slate-300 text-xs mt-1">
                        All 6/6 corporate, domain &amp; physical office checks verified.
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-500/30 bg-slate-50 dark:bg-slate-500/5 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-slate-600 dark:text-slate-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">Silver Badge</div>
                      <div className="text-slate-600 dark:text-slate-300 text-xs mt-1">
                        3–5 checks verified; pending physical geo-check or secondary audit.
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/5 flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-rose-900 dark:text-rose-300">No Badge</div>
                      <div className="text-rose-800/80 dark:text-slate-300 text-xs mt-1">
                        Unverified / self-declared or domain mismatch flagged.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0B0D10] border border-slate-200 dark:border-[#1E222A] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                        <th className="py-3.5 px-4">Company</th>
                        <th className="py-3.5 px-4">CIN &amp; GSTIN</th>
                        <th className="py-3.5 px-4">Headcount &amp; Est.</th>
                        <th className="py-3.5 px-4">HR Domain &amp; Office</th>
                        <th className="py-3.5 px-4 text-right whitespace-nowrap">Badge</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-[#1A1E26]">
                      {drives.map((d) => {
                        const vis = isCompanyNameVisible(
                          d,
                          role,
                          applications,
                          CURRENT_STUDENT_PROFILE.id,
                          currentUser.subRole
                        );
                        return (
                          <tr
                            key={d.id}
                            onClick={() => setSelectedDriveId(d.id)}
                            className="hover:bg-slate-50 dark:hover:bg-[#111419] cursor-pointer transition-colors"
                          >
                            <td className="py-4 px-4">
                              <div className="font-semibold text-slate-900 dark:text-white">
                                {vis.visible ? d.company.brandName : d.maskedAlias}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {vis.visible ? d.company.legalName : d.company.sector}
                              </div>
                            </td>
                            <td className="py-4 px-4 font-mono text-xs whitespace-nowrap">
                              <div className="text-slate-800 dark:text-slate-200">{d.verification.cin}</div>
                              <div className="text-slate-500 dark:text-slate-400 mt-0.5">{d.verification.gst}</div>
                            </td>
                            <td className="py-4 px-4 text-xs whitespace-nowrap">
                              <div className="font-mono text-slate-800 dark:text-slate-200">
                                {d.verification.employeeCount}
                              </div>
                              <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                                Est. {d.verification.yearsOfEstablishment} yrs
                              </div>
                            </td>
                            <td className="py-4 px-4 text-xs">
                              <div className="font-mono text-emerald-700 dark:text-[#34D562]">
                                {vis.visible ? d.verification.hrEmail : 'Masked until reveal'}
                              </div>
                              <div className="text-slate-500 dark:text-slate-400 mt-0.5 max-w-[240px] truncate">
                                {vis.visible
                                  ? d.verification.realOfficeLocation
                                  : `${d.company.hqCity} (Address Masked)`}
                              </div>
                            </td>
                            <td className="py-4 px-4 text-right whitespace-nowrap">
                              <VerificationBadgePill badge={d.verification.badge} />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* SECTION: COMPANY POC DIRECTORY (RBAC GATED) */}
          {activeNav === 'poc' && (
            <section className="bg-white dark:bg-[#10131A] border border-slate-200 dark:border-[#1E2430] rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-200 dark:border-[#1E2430] flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Company Point of Contact (PoC) Directory
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Direct recruiter phone numbers, corporate emails, and escalation contacts.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-md text-xs font-mono font-medium bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
                  Admin-Only Module
                </span>
              </div>

              {pocAllowed ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                        <th className="py-3.5 px-5">Company</th>
                        <th className="py-3.5 px-5">Primary PoC</th>
                        <th className="py-3.5 px-5">Designation</th>
                        <th className="py-3.5 px-5">Direct Phone</th>
                        <th className="py-3.5 px-5">Corporate Email</th>
                        <th className="py-3.5 px-5">Escalation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-[#1A202C]">
                      {drives.map((d) => (
                        <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-[#141821]">
                          <td className="py-4 px-5 font-semibold text-slate-900 dark:text-white">{d.company.brandName}</td>
                          <td className="py-4 px-5 text-slate-800 dark:text-white">{d.poc.name}</td>
                          <td className="py-4 px-5 text-slate-600 dark:text-slate-300">{d.poc.designation}</td>
                          <td className="py-4 px-5 font-mono text-xs text-emerald-700 dark:text-[#34D562] whitespace-nowrap">
                            {d.poc.phone}
                          </td>
                          <td className="py-4 px-5 font-mono text-xs text-slate-700 dark:text-slate-200">
                            {d.poc.email}
                          </td>
                          <td className="py-4 px-5 text-xs text-slate-500 dark:text-slate-400">
                            {d.poc.escalationName ? (
                              <span>
                                {d.poc.escalationName} ·{' '}
                                <span className="font-mono text-slate-700 dark:text-slate-300">
                                  {d.poc.escalationPhone}
                                </span>
                              </span>
                            ) : (
                              '—'
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-[#141821] border border-slate-200 dark:border-[#262E3D] text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Access Restricted — Company PoC Details
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
                    {role === 'manager'
                      ? `Manager (${managerSubRole}) has full access to drives, verification audits, student pipelines, and screening tests, EXCEPT Company PoC Details.`
                      : 'Company PoC phone numbers and direct HR contacts are private.'}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* SECTION: STUDENTS & TPO CONTROL */}
          {activeNav === 'students' && (
            <section className="space-y-5">
              <div className="bg-white dark:bg-[#10131A] border border-slate-200 dark:border-[#1E2430] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2.5 pr-4 border-r border-slate-200 dark:border-[#1E2430]">
                    <GogLogo className="h-8 w-auto" />
                    <span className="text-slate-400 font-semibold">×</span>
                    <CollegeLogoBadge
                      collegeCode={tpoProfile.collegeCode}
                      color={tpoProfile.collegeLogoColor}
                      logoUrl={
                        tpoProfile.logoUrl ||
                        colleges.find((c) => c.collegeCode === tpoProfile.collegeCode)?.logoUrl
                      }
                      className="w-11 h-11"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-950 dark:text-white">
                        {tpoProfile.tpoName}
                      </h3>
                      <span className="px-2 py-0.5 text-[11px] font-mono bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 rounded">
                        Mandatory TPO ID
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {tpoProfile.designation} · {tpoProfile.collegeName} ({tpoProfile.city})
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      {tpoProfile.email} · {tpoProfile.phone}
                    </p>
                  </div>
                </div>
                {(role === 'tpo' || role === 'admin') && (
                  <button
                    onClick={() => setShowTpoModal(true)}
                    className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-[#262E3D] bg-slate-50 dark:bg-[#141821] hover:bg-slate-100 dark:hover:bg-[#1B202C] text-xs font-medium text-slate-800 dark:text-white cursor-pointer"
                  >
                    Edit TPO &amp; College Details
                  </button>
                )}
              </div>

              <div className="bg-white dark:bg-[#10131A] border border-slate-200 dark:border-[#1E2430] rounded-xl overflow-hidden">
                <div className="p-5 border-b border-slate-200 dark:border-[#1E2430] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                      All Companies &amp; Student Status Transparency Ledger
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Click any student to inspect full academic &amp; contact details. TPOs can
                      remove a student with a mandatory reason.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {role !== 'tpo' && (
                      <select
                        value={studentCollegeFilter}
                        onChange={(e) => setStudentCollegeFilter(e.target.value)}
                        className="bg-white dark:bg-[#090B10] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-[#262E3D] rounded-lg px-3 py-1.5 text-xs font-semibold max-w-[220px]"
                      >
                        <option value="all">All Colleges ({colleges.length})</option>
                        {colleges.map((c) => (
                          <option key={c.collegeCode} value={c.collegeName}>
                            {c.collegeCode} — {c.collegeName}
                          </option>
                        ))}
                      </select>
                    )}
                    <select
                      value={studentDriveFilter}
                      onChange={(e) => setStudentDriveFilter(e.target.value)}
                      className="bg-white dark:bg-[#090B10] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-[#262E3D] rounded-lg px-3 py-1.5 text-xs font-semibold max-w-[230px]"
                    >
                      <option value="all">All Companies / Drives</option>
                      {drives.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.opening.driveCode} — {getDisplayCompanyName(d, role, applications, studentProfile.id, currentUser?.subRole)}
                        </option>
                      ))}
                    </select>
                    <select
                      value={studentStatusFilter}
                      onChange={(e) =>
                        setStudentStatusFilter(e.target.value as 'all' | ApplicationStatus)
                      }
                      className="bg-white dark:bg-[#090B10] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-[#262E3D] rounded-lg px-3 py-1.5 text-xs font-medium"
                    >
                      <option value="all">All Statuses</option>
                      <option value="Registered">Registered</option>
                      <option value="Screening Passed">Screening Passed</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Interviewing">Interviewing</option>
                      <option value="Offered">Offered</option>
                      <option value="Removed by TPO">Removed by TPO</option>
                    </select>
                    {(role === 'admin' || role === 'manager' || role === 'tpo') && (
                      <>
                        <button
                          onClick={() => setShowCsvImportModal(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#262E3D] bg-white dark:bg-[#090B10] hover:bg-slate-50 dark:hover:bg-[#141821] text-slate-700 dark:text-slate-200 text-xs font-medium cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5" /> Import CSV
                        </button>
                        <button
                          onClick={() => setShowEnrollStudentModal(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-xs font-semibold cursor-pointer"
                        >
                          <UserPlus className="w-3.5 h-3.5" /> Enroll Student
                        </button>
                      </>
                    )}
                    {role === 'tpo' && (
                      <div className="flex items-center gap-2 text-xs bg-slate-100 dark:bg-[#141821] border border-slate-200 dark:border-[#262E3D] px-3 py-1.5 rounded-lg">
                        <UserCheck className="w-4 h-4 text-emerald-600 dark:text-[#34D562]" />
                        <span>
                          TPO: <strong className="text-slate-900 dark:text-white">{tpoProfile.tpoName}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {role === 'tpo' && (
                  <div className="px-5 py-3.5 bg-slate-50/90 dark:bg-[#0D111A] border-b border-slate-200 dark:border-[#1E2430]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                      Company-Wise Shortlisting Status · {tpoProfile.collegeName}
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {drives.map((d) => {
                        const myApps = applications.filter(
                          (a) => a.driveId === d.id && a.collegeName === tpoProfile.collegeName
                        );
                        if (myApps.length === 0) return null;
                        const shortlisted = myApps.filter(
                          (a) => a.status === 'Shortlisted' || a.status === 'Interviewing'
                        ).length;
                        const offered = myApps.filter((a) => a.status === 'Offered').length;
                        const active = studentDriveFilter === d.id;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setStudentDriveFilter(active ? 'all' : d.id)}
                            className={`px-3 py-2 rounded-xl border text-left text-xs cursor-pointer transition-colors ${
                              active
                                ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400 text-emerald-950 dark:text-white'
                                : 'bg-white dark:bg-[#111622] border-slate-200 dark:border-slate-800 hover:border-emerald-300'
                            }`}
                          >
                            <div className="font-bold text-slate-900 dark:text-white">
                              {getDisplayCompanyName(d, role, applications, studentProfile.id, currentUser?.subRole)}
                            </div>
                            <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 font-mono">
                              {myApps.length} Applied ·{' '}
                              <span className="text-indigo-700 dark:text-indigo-300 font-semibold">
                                {shortlisted} Shortlisted
                              </span>{' '}
                              ·{' '}
                              <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
                                {offered} Offered
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                        <th className="py-3.5 px-4">Student</th>
                        <th className="py-3.5 px-4">College</th>
                        <th className="py-3.5 px-4">Drive / Company</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Branch &amp; CGPA</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Test Score</th>
                        <th className="py-3.5 px-4">Status &amp; Audit</th>
                        {(role === 'tpo' ||
                          role === 'admin' ||
                          role === 'manager' ||
                          role === 'company') && (
                          <th className="py-3.5 px-4 text-right whitespace-nowrap">Action</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-[#1A202C]">
                      {filteredApplications.map((app) => {
                        const drive = drives.find((d) => d.id === app.driveId);
                        const colInfo = colleges.find((c) => c.collegeName === app.collegeName);
                        const companyLabel = drive
                          ? getDisplayCompanyName(
                              drive,
                              role,
                              applications,
                              CURRENT_STUDENT_PROFILE.id,
                              currentUser.subRole
                            )
                          : app.driveId;

                        return (
                          <tr
                            key={app.id}
                            onClick={() => setSelectedStudentApp(app)}
                            className="hover:bg-slate-50 dark:hover:bg-[#141821] cursor-pointer"
                          >
                            <td className="py-4 px-4">
                              <div className="font-bold text-slate-950 dark:text-white">{app.studentName}</div>
                              <div className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {app.rollNo}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2.5">
                                <CollegeLogoBadge
                                  collegeCode={colInfo?.collegeCode || 'CLG'}
                                  color={colInfo?.collegeLogoColor}
                                  logoUrl={colInfo?.logoUrl}
                                  className="w-11 h-8"
                                />
                                <div className="min-w-0">
                                  <div className="font-semibold text-xs text-slate-900 dark:text-white truncate max-w-[170px]">
                                    {colInfo?.collegeCode || app.collegeName}
                                  </div>
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[170px]">
                                    {app.collegeName}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <div className="font-medium text-slate-900 dark:text-white">{companyLabel}</div>
                              <div className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {drive?.opening.driveCode}
                              </div>
                            </td>
                            <td className="py-4 px-4 font-mono text-xs text-slate-700 dark:text-slate-200 whitespace-nowrap">
                              {app.branch} · {app.cgpa}
                            </td>
                            <td className="py-4 px-4 font-mono text-sm text-slate-800 dark:text-slate-200 font-medium whitespace-nowrap">
                              {(() => {
                                const driveTest = screeningTests.find((t) => t.driveId === app.driveId);
                                const canSeeScore =
                                  role === 'admin' ||
                                  role === 'company' ||
                                  Boolean(driveTest?.scoresPublished);
                                if (app.screeningScore === undefined) return <div>—</div>;
                                if (!canSeeScore) {
                                  return (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                                      Pending Release
                                    </span>
                                  );
                                }
                                return <div>{app.screeningScore}%</div>;
                              })()}
                              {((app.proctoringViolations ?? app.tabWarnings ?? 0) > 0) && (
                                <div
                                  title={(app.violationLogs || []).join('\n')}
                                  className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-[10px] font-semibold text-rose-700 dark:text-rose-300"
                                >
                                  ⚠ {app.proctoringViolations ?? app.tabWarnings} Proctor Warn
                                  {(app.voiceWarnings ?? 0) > 0 ? ` (${app.voiceWarnings} dB)` : ''}
                                </div>
                              )}
                            </td>
                            <td className="py-4 px-4">
                              <ApplicationStatusPill status={app.status} />
                              {app.removedByTpo && (
                                <div className="text-xs text-rose-600 dark:text-rose-300 mt-1.5 max-w-xs">
                                  <strong className="text-rose-700 dark:text-rose-200">
                                    {app.removedByTpo.tpoName}:
                                  </strong>{' '}
                                  {app.removedByTpo.reason}
                                </div>
                              )}
                            </td>
                            {(role === 'admin' || role === 'manager' || role === 'company') && (
                              <td
                                className="py-4 px-4 text-right whitespace-nowrap"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {app.status !== 'Removed by TPO' ? (
                                  <select
                                    value={app.status}
                                    onChange={(e) =>
                                      handleUpdateStudentStatus(
                                        app.id,
                                        e.target.value as ApplicationStatus
                                      )
                                    }
                                    className="bg-white dark:bg-[#090B10] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-[#262E3D] rounded-md px-2.5 py-1 text-xs"
                                  >
                                    <option value="Registered">Registered</option>
                                    <option value="Screening Passed">Screening Passed</option>
                                    <option value="Screening Failed">Screening Failed</option>
                                    <option value="Shortlisted">Shortlisted</option>
                                    <option value="Interviewing">Interviewing</option>
                                    <option value="Offered">Offered</option>
                                  </select>
                                ) : (
                                  <span className="text-xs text-slate-500">Locked (TPO Removed)</span>
                                )}
                              </td>
                            )}
                            {role === 'tpo' && (
                              <td
                                className="py-4 px-4 text-right whitespace-nowrap"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {app.status === 'Removed by TPO' ? (
                                  <span className="text-xs text-slate-500">Removed</span>
                                ) : inlineRemovingAppId === app.id ? (
                                  <div className="flex items-center justify-end gap-2">
                                    <input
                                      value={inlineRemovalReason}
                                      onChange={(e) => setInlineRemovalReason(e.target.value)}
                                      placeholder="Mandatory reason..."
                                      className="bg-white dark:bg-[#090B10] text-slate-900 dark:text-white border border-slate-300 dark:border-[#262E3D] rounded-md px-2.5 py-1.5 text-xs w-44"
                                    />
                                    <button
                                      disabled={!inlineRemovalReason.trim()}
                                      onClick={() => {
                                        handleRemoveStudentByTpo(
                                          app.id,
                                          'Already Placed (Dream Offer)',
                                          inlineRemovalReason.trim()
                                        );
                                        setInlineRemovingAppId(null);
                                        setInlineRemovalReason('');
                                      }}
                                      className="px-2.5 py-1.5 rounded-md bg-rose-600 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      onClick={() => {
                                        setInlineRemovingAppId(null);
                                        setInlineRemovalReason('');
                                      }}
                                      className="px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-[#262E3D] text-slate-600 dark:text-slate-300 text-xs cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setInlineRemovingAppId(app.id)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-xs font-medium cursor-pointer"
                                  >
                                    <UserMinus className="w-3.5 h-3.5" /> Remove
                                  </button>
                                )}
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* SECTION: SCREENING TESTS */}
          {activeNav === 'screening' && (
            <section className="space-y-6">
              <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#262E40] rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Portal Screening Tests</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    {role === 'tpo'
                      ? `Assessment overview and pass/fail counts for ${tpoProfile.collegeName}.`
                      : 'Companies can author screening tests directly, or GoG Managers (AD, HoI, OM) can create tests on behalf of a company.'}
                  </p>
                </div>
                {(role === 'company' || role === 'manager' || role === 'admin') && (
                  <button
                    onClick={() => {
                      setTestBuilderDriveId(drives[0]?.id || null);
                      setShowTestBuilder(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> New Screening Test
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {screeningTests.map((test) => {
                  const drive = drives.find((d) => d.id === test.driveId);
                  const companyLabel = drive
                    ? getDisplayCompanyName(
                        drive,
                        role,
                        applications,
                        CURRENT_STUDENT_PROFILE.id
                      )
                    : test.driveId;
                  const studentApp = applications.find(
                    (a) =>
                      a.driveId === test.driveId && a.studentId === CURRENT_STUDENT_PROFILE.id
                  );

                  const scopedApps =
                    role === 'tpo'
                      ? applications.filter(
                          (a) =>
                            a.driveId === test.driveId &&
                            a.collegeName === tpoProfile.collegeName
                        )
                      : applications.filter((a) => a.driveId === test.driveId);
                  const attempted = scopedApps.filter((a) => a.screeningScore !== undefined);
                  const passedCount = attempted.filter(
                    (a) => (a.screeningScore ?? 0) >= test.passingPercentage
                  ).length;
                  const topics = Array.from(new Set(test.questions.map((q) => q.topic)));

                  return (
                    <div
                      key={test.id}
                      className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#262E40] border-t-4 border-t-emerald-500 dark:border-t-[#34D562] rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                              {drive?.opening.driveCode || test.driveId}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30 text-[11px] font-semibold">
                              <ShieldCheck className="w-3 h-3" /> Fullscreen + Mic dB
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                            {drive?.opening.roleTitle}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">{test.title}</h3>
                          <p className="text-sm font-semibold text-emerald-700 dark:text-[#34D562] mt-0.5">
                            {companyLabel}
                          </p>
                        </div>

                        {/* 3-Cell Colorful Assessment Spec Strip */}
                        <div className="grid grid-cols-3 gap-3">
                          <div className="p-3 rounded-xl bg-indigo-50/80 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30">
                            <div className="text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                              Questions
                            </div>
                            <div className="font-mono text-sm font-bold text-indigo-950 dark:text-white mt-0.5">
                              {test.questions.length} MCQs
                            </div>
                          </div>
                          <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30">
                            <div className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                              Duration
                            </div>
                            <div className="font-mono text-sm font-bold text-amber-950 dark:text-white mt-0.5">
                              {test.durationMinutes} mins
                            </div>
                          </div>
                          <div className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
                            <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                              Pass Cutoff
                            </div>
                            <div className="font-mono text-sm font-bold text-emerald-900 dark:text-[#34D562] mt-0.5">
                              {test.passingPercentage}%
                            </div>
                          </div>
                        </div>

                        {/* Topics & Participation */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap gap-1.5">
                            {topics.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-500/30 text-sky-800 dark:text-sky-200 font-medium"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <span className="font-mono text-slate-600 dark:text-slate-300">
                            {attempted.length} Attempted ·{' '}
                            <span className="text-emerald-700 dark:text-[#34D562] font-semibold">
                              {passedCount} Passed
                            </span>
                          </span>
                        </div>

                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Authored by:{' '}
                          <span className="font-medium text-slate-800 dark:text-slate-200">{test.createdByName}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 dark:border-[#262E40] flex flex-wrap items-center justify-between gap-2">
                        {role === 'student' ? (
                          studentApp ? (
                            <button
                              onClick={() =>
                                setActiveTestRunner({ testId: test.id, driveId: test.driveId })
                              }
                              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                            >
                              {studentApp.screeningScore !== undefined
                                ? test.scoresPublished
                                  ? `Retake Full-Screen Test (Score: ${studentApp.screeningScore}%)`
                                  : 'Submitted · Score Pending Release (Retake)'
                                : 'Start Full-Screen Test'}
                            </button>
                          ) : (
                            <button
                              onClick={() => handleRegisterStudent(test.driveId)}
                              className="px-4 py-2 rounded-xl border border-amber-300 dark:border-[#D4AF37]/40 bg-amber-50 dark:bg-[#D4AF37]/15 text-amber-800 dark:text-[#F3D27A] text-xs font-semibold cursor-pointer"
                            >
                              Register to Unlock Test
                            </button>
                          )
                        ) : (
                          <>
                            <button
                              onClick={() => {
                                if (drive) {
                                  setDrawerInitialTab('screening');
                                  setSelectedDriveId(drive.id);
                                }
                              }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
                            >
                              <FileCheck2 className="w-3.5 h-3.5" /> View Questions &amp; Drive
                            </button>
                            {(role === 'admin' || role === 'company' || role === 'manager') && (
                              <button
                                onClick={async () => {
                                  setScreeningTests((prev) => prev.filter((t) => t.id !== test.id));
                                  const log = buildAuditEntry(
                                    'Deleted Screening Test',
                                    `${test.title}`,
                                    `Removed screening assessment for ${drive?.opening.driveCode || test.driveId}.`
                                  );
                                  setAuditLogs((prev) => [log, ...prev]);
                                  if (backendOnline) {
                                    await fetch(`/api/tests?id=${encodeURIComponent(test.id)}`, {
                                      method: 'DELETE',
                                    }).catch(() => {});
                                  }
                                }}
                                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 text-rose-700 dark:text-rose-300 text-xs font-semibold cursor-pointer"
                              >
                                Delete
                              </button>
                            )}

                            {(role === 'company' || role === 'admin') && (
                              <button
                                onClick={async () => {
                                  const nextPub = !test.scoresPublished;
                                  setScreeningTests((prev) =>
                                    prev.map((t) =>
                                      t.id === test.id ? { ...t, scoresPublished: nextPub } : t
                                    )
                                  );
                                  const log = buildAuditEntry(
                                    nextPub ? 'Released Screening Scores' : 'Locked Screening Scores',
                                    `${drive?.opening.driveCode || test.driveId} · ${test.title}`,
                                    nextPub
                                      ? 'Marks & percentages released to TPOs and Students.'
                                      : 'Marks hidden from TPOs and Students (Company/Admin only).'
                                  );
                                  setAuditLogs((prev) => [log, ...prev]);
                                  if (nextPub) {
                                    pushNotification(
                                      'tpo',
                                      `Scores Released · ${drive?.opening.driveCode || ''}`,
                                      `Screening marks for ${test.title} are now visible to TPOs and Students.`
                                    );
                                    pushNotification(
                                      'student',
                                      `Scores Released · ${drive?.opening.driveCode || ''}`,
                                      `Your screening test marks for ${test.title} have been released.`
                                    );
                                  }
                                  if (backendOnline) {
                                    await fetch('/api/tests', {
                                      method: 'PATCH',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({
                                        testId: test.id,
                                        updates: { scoresPublished: nextPub },
                                        auditLog: log,
                                      }),
                                    }).catch(() => {});
                                  }
                                }}
                                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                                  test.scoresPublished
                                    ? 'bg-sky-600 hover:bg-sky-700 text-white shadow-xs'
                                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700'
                                }`}
                              >
                                {test.scoresPublished ? 'Scores Released' : 'Release Scores'}
                              </button>
                            )}
                            {(role === 'company' || role === 'manager' || role === 'admin') && (
                              <button
                                onClick={async () => {
                                  const nextShared = !test.sharedWithStudents;
                                  setScreeningTests((prev) =>
                                    prev.map((t) =>
                                      t.id === test.id
                                        ? { ...t, sharedWithStudents: nextShared }
                                        : t
                                    )
                                  );
                                  const log = buildAuditEntry(
                                    nextShared
                                      ? 'Shared Screening Test with Students'
                                      : 'Unshared Screening Test from Students',
                                    `${drive?.opening.driveCode || test.driveId} · ${test.title}`,
                                    nextShared
                                      ? 'Test published and shared with registered students.'
                                      : 'Test hidden from students (Not Shared with Students).'
                                  );
                                  setAuditLogs((prev) => [log, ...prev]);
                                  if (nextShared) {
                                    pushNotification(
                                      'student',
                                      `Screening Test Shared · ${drive?.opening.driveCode || ''}`,
                                      `${test.title} is now live for registered students.`
                                    );
                                  }
                                  if (backendOnline) {
                                    await fetch('/api/tests', {
                                      method: 'PATCH',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({
                                        testId: test.id,
                                        updates: { sharedWithStudents: nextShared },
                                        auditLog: log,
                                      }),
                                    }).catch(() => {});
                                  }
                                }}
                                title={
                                  test.sharedWithStudents
                                    ? 'Click to mark as Not Shared with Students'
                                    : 'Click to mark as Shared with Students'
                                }
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                                  test.sharedWithStudents
                                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                                    : 'bg-amber-50 hover:bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/35'
                                }`}
                              >
                                <span
                                  className={`w-2 h-2 rounded-full ${
                                    test.sharedWithStudents ? 'bg-white' : 'bg-amber-500'
                                  }`}
                                />
                                {test.sharedWithStudents
                                  ? 'Shared with Students'
                                  : 'Not Shared with Students'}
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* SECTION: USERS & ROLES (ADMIN) */}
          {activeNav === 'users' && role === 'admin' && (
            <div className="space-y-5">
              {unmaskRequests.some((r) => r.status === 'Pending') && (
                <div className="bg-amber-50/70 dark:bg-[#0B0D10] border border-amber-300 dark:border-amber-500/35 rounded-xl p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                    Pending Unmask Requests (Head of Institute &amp; TPO)
                  </h3>
                  {unmaskRequests
                    .filter((r) => r.status === 'Pending')
                    .map((req) => (
                      <div
                        key={req.id}
                        className="p-3.5 rounded-lg bg-white dark:bg-[#08090C] border border-amber-200 dark:border-[#1E222A] flex flex-wrap items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {req.driveCode} · Requested by {req.requestedBy}
                          </div>
                          <div className="text-slate-600 dark:text-slate-400 mt-0.5">{req.reason}</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleResolveUnmaskRequest(req.id, true)}
                            className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] text-white dark:text-[#050505] font-semibold cursor-pointer"
                          >
                            Approve (Level 1)
                          </button>
                          <button
                            onClick={() => handleResolveUnmaskRequest(req.id, false)}
                            className="px-3 py-1.5 rounded border border-rose-300 dark:border-rose-500/40 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10 font-semibold cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
              <UserManagementView
                users={users}
                colleges={colleges}
                onToggleStatus={async (userId) => {
                  const target = users.find((u) => u.id === userId);
                  if (!target) return;
                  const nextStatus = target.status === 'Active' ? 'Suspended' : 'Active';
                  setUsers((prev) =>
                    prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u))
                  );
                  const log = buildAuditEntry(
                    nextStatus === 'Suspended' ? 'Suspended User Account' : 'Activated User Account',
                    target.email,
                    `Admin changed status for ${target.name} (${target.subRole || target.role}) to ${nextStatus}.`
                  );
                  setAuditLogs((prev) => [log, ...prev]);
                  if (backendOnline) {
                    await fetch('/api/users', {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        actorRole: role,
                        userId,
                        updates: { status: nextStatus },
                        auditLog: log,
                      }),
                    }).catch(() => {});
                  }
                }}
                onCreateUser={async (newUser) => {
                  const emailLower = newUser.email.toLowerCase();
                  if (users.some((u) => u.email.toLowerCase() === emailLower)) {
                    return { ok: false, error: 'An account with this email already exists.' };
                  }
                  const created: UserAccount = {
                    ...newUser,
                    id: `usr-${Date.now()}`,
                    email: emailLower,
                  };
                  const log = buildAuditEntry(
                    'Created Portal User',
                    created.email,
                    `Admin created ${created.subRole || created.role} account for ${created.name}.`
                  );
                  if (backendOnline) {
                    try {
                      const res = await fetch('/api/users', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ actorRole: role, user: created, auditLog: log }),
                      });
                      const data = await res.json();
                      if (!res.ok) {
                        return { ok: false, error: data.error || 'Failed to create user.' };
                      }
                      setUsers(data.users);
                      setAuditLogs(data.auditLogs);
                      return { ok: true };
                    } catch {
                      // fallback to local state below
                    }
                  }
                  setUsers((prev) => [...prev, created]);
                  setAuditLogs((prev) => [log, ...prev]);
                  return { ok: true };
                }}
                onUpdateUserPermissions={async (userId, updates) => {
                  const target = users.find((u) => u.id === userId);
                  if (!target) return;
                  const log = buildAuditEntry(
                    'Updated User Permissions',
                    target.email,
                    `Admin updated permissions & college scope for ${target.name} (${target.subRole || target.role}).`
                  );
                  setUsers((prev) =>
                    prev.map((u) => (u.id === userId ? { ...u, ...updates } : u))
                  );
                  setAuditLogs((prev) => [log, ...prev]);
                  if (backendOnline) {
                    await fetch('/api/users', {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ actorRole: role, userId, updates, auditLog: log }),
                    }).catch(() => {});
                  }
                }}
              />
            </div>
          )}

          {/* SECTION: AUDIT LOG */}
          {activeNav === 'audit' && (
            <section className="bg-white dark:bg-[#10131A] border border-slate-200 dark:border-[#1E2430] rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-200 dark:border-[#1E2430]">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Institutional Transparency &amp; Audit Ledger
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Immutable log of Admin unmasking, verification badge changes, screening test
                  publications, and TPO student removals.
                </p>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-[#1A202C]">
                {auditLogs.map((log) => (
                  <div key={log.id} className="p-5 flex items-start justify-between gap-4 text-sm hover:bg-slate-50/70 dark:hover:bg-slate-800/20">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <RoleBadgePill role={log.actorRole} />
                        <span className="font-bold text-slate-950 dark:text-white">{log.action}</span>
                        <span className="text-slate-400">·</span>
                        <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{log.target}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 text-xs">{log.details}</p>
                      <div className="text-xs text-slate-500">
                        Actor: <strong className="font-semibold text-slate-800 dark:text-slate-200">{log.actorName}</strong>
                      </div>
                    </div>
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0">
                      {formatDateShort(log.timestamp)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Drawers & Modals */}
      {selectedDrive && (
        <DriveDetailDrawer
          drive={selectedDrive}
          role={role}
          roleSubRole={currentUser.subRole}
          applications={applications}
          screeningTest={screeningTests.find((t) => t.driveId === selectedDrive.id)}
          currentStudentId={studentProfile.id}
          tpoProfile={tpoProfile}
          initialTab={drawerInitialTab}
          onClose={() => {
            setSelectedDriveId(null);
            setDrawerInitialTab('opening');
          }}
          onToggleTpoDisplay={handleToggleTpoDisplay}
          onToggleRoleVisibility={handleToggleRoleVisibility}
          onToggleTestAnswerVisibility={(testId, target) => {
            setScreeningTests((prev) =>
              prev.map((t) =>
                t.id === testId
                  ? target === 'staff'
                    ? { ...t, answersVisibleToStaff: !t.answersVisibleToStaff }
                    : { ...t, answersVisibleAfterTest: !t.answersVisibleAfterTest }
                  : t
              )
            );
          }}
          onSetMaskLevel={handleSetMaskLevel}
          onRequestUnmask={handleRequestUnmask}
          canRequestUnmask={currentUser.permissions?.canRequestUnmask}
          onUpdateBadge={handleUpdateBadge}
          onToggleVerificationCheck={handleToggleVerificationCheck}
          onRegisterStudent={handleRegisterStudent}
          onRemoveStudentByTpo={handleRemoveStudentByTpo}
          onShortlistStudent={(appId) => handleUpdateStudentStatus(appId, 'Shortlisted')}
          onOpenTestRunner={(testId, driveId) => setActiveTestRunner({ testId, driveId })}
          onOpenTestBuilder={(driveId) => {
            setTestBuilderDriveId(driveId);
            setShowTestBuilder(true);
          }}
        />
      )}

      {showRegisterModal && (
        <CompanyRegistrationModal
          onClose={() => setShowRegisterModal(false)}
          onSubmitDrive={handleAddDrive}
          existingCount={drives.length}
        />
      )}

      {showTestBuilder && (
        <ScreeningTestBuilderModal
          drives={drives}
          initialDriveId={testBuilderDriveId || undefined}
          role={role}
          actorName={
            role === 'manager'
              ? `Sneha Iyer (${managerSubRole})`
              : role === 'admin'
              ? `Vikramaditya Rao (${adminSubRole})`
              : 'Employer HR'
          }
          onClose={() => setShowTestBuilder(false)}
          onSaveTest={handleSaveScreeningTest}
        />
      )}

      {activeTestRunner && (() => {
        const runnerDrive = drives.find((d) => d.id === activeTestRunner.driveId);
        const runnerTest = screeningTests.find((t) => t.id === activeTestRunner.testId);
        if (!runnerTest) return null;
        return (
          <ScreeningTestRunnerModal
            test={runnerTest}
            driveId={activeTestRunner.driveId}
            companyName={
              runnerDrive
                ? runnerDrive.isDisplayedToTpo ||
                  applications.some(
                    (a) => a.driveId === runnerDrive.id && a.studentId === studentProfile.id
                  )
                  ? runnerDrive.company.brandName
                  : runnerDrive.maskedAlias
                : 'Partner Company'
            }
            driveCode={runnerDrive?.opening.driveCode}
            roleTitle={runnerDrive?.opening.roleTitle}
            onClose={() => setActiveTestRunner(null)}
            onComplete={handleCompleteTest}
          />
        );
      })()}

      {showTpoModal && (
        <TpoProfileModal
          profile={tpoProfile}
          onSave={async (updated) => {
            const log = buildAuditEntry(
              'Updated TPO & College Branding',
              updated.collegeName,
              `Mandatory TPO Name set to ${updated.tpoName}.`,
              updated.tpoName
            );
            setTpoProfile(updated);
            setColleges((prev) =>
              prev.map((c) => (c.collegeCode === updated.collegeCode ? updated : c))
            );
            setAuditLogs((prev) => [log, ...prev]);
            if (storageMode === 'api') {
              const ok = await portalApi.updateTpoProfile(updated, log);
              setBackendOnline(ok);
            }
          }}
          onClose={() => setShowTpoModal(false)}
        />
      )}

      {showEnrollStudentModal && (
        <EnrollStudentModal
          drives={drives}
          defaultCollegeName={tpoProfile.collegeName}
          onClose={() => setShowEnrollStudentModal(false)}
          onEnroll={handleEnrollStudent}
        />
      )}

      {selectedStudentApp && (
        <StudentDetailModal
          application={selectedStudentApp}
          companyName={(() => {
            const d = drives.find((x) => x.id === selectedStudentApp.driveId);
            return d
              ? getDisplayCompanyName(d, role, applications, CURRENT_STUDENT_PROFILE.id)
              : selectedStudentApp.driveId;
          })()}
          driveCode={
            drives.find((x) => x.id === selectedStudentApp.driveId)?.opening.driveCode || ''
          }
          onClose={() => setSelectedStudentApp(null)}
        />
      )}
      {showLoginModal && (
        <LoginModal
          users={users}
          currentUser={currentUser}
          onLogin={handleLoginUser}
          onClose={() => setShowLoginModal(false)}
        />
      )}

      {showCsvImportModal && (
        <CsvImportModal
          drives={drives}
          defaultCollegeName={tpoProfile.collegeName}
          existingApplications={applications}
          onClose={() => setShowCsvImportModal(false)}
          onImport={(newApps) => {
            setApplications((prev) => [...newApps, ...prev]);
            const log = buildAuditEntry(
              'Bulk Imported Students via CSV',
              `${newApps.length} students`,
              `Imported into ${tpoProfile.collegeName}.`
            );
            setAuditLogs((prev) => [log, ...prev]);
          }}
        />
      )}
    </div>
  );
}

export default App;
