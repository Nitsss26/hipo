import {
  INITIAL_APPLICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_BATCHES,
  INITIAL_DRIVES,
  INITIAL_SCREENING_TESTS,
  INITIAL_STUDENT_ROSTER,
  INITIAL_TPO_PROFILE,
  PARTNER_COLLEGES,
  SEEDED_USER_ACCOUNTS,
} from '../data/seedData';
import type {
  ApplicationStatus,
  AuditLogEntry,
  CollegeStudentRecord,
  CompanyDrive,
  CompanyPoC,
  CompanyVerification,
  DriveBatch,
  OpeningDetails,
  ScreeningTest,
  StudentApplication,
  TpoProfile,
  TpoRemovalRecord,
  UserAccount,
} from '../types/portal';

const FALLBACK_STORAGE_KEY = 'gog_aegis_portal_v3';

export interface PortalStatePayload {
  drives: CompanyDrive[];
  applications: StudentApplication[];
  screeningTests: ScreeningTest[];
  tpoProfile: TpoProfile;
  auditLogs: AuditLogEntry[];
  colleges?: TpoProfile[];
  users?: UserAccount[];
  batches?: DriveBatch[];
  studentRoster?: CollegeStudentRecord[];
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 1800
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export function loadLocalFallback(): PortalStatePayload {
  try {
    const raw = localStorage.getItem(FALLBACK_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    drives: INITIAL_DRIVES,
    applications: INITIAL_APPLICATIONS,
    screeningTests: INITIAL_SCREENING_TESTS,
    tpoProfile: INITIAL_TPO_PROFILE,
    auditLogs: INITIAL_AUDIT_LOGS,
    colleges: PARTNER_COLLEGES,
    users: SEEDED_USER_ACCOUNTS,
    batches: INITIAL_BATCHES,
    studentRoster: INITIAL_STUDENT_ROSTER,
  };
}

export function saveLocalFallback(payload: PortalStatePayload) {
  try {
    localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore
  }
}

export const portalApi = {
  async bootstrap(): Promise<{ data: PortalStatePayload; backendOnline: boolean }> {
    try {
      const res = await fetchWithTimeout('/api/bootstrap');
      if (!res.ok) throw new Error('API error');
      const data = (await res.json()) as PortalStatePayload;
      saveLocalFallback(data);
      return { data, backendOnline: true };
    } catch {
      return { data: loadLocalFallback(), backendOnline: false };
    }
  },

  async reset(): Promise<{ data: PortalStatePayload; backendOnline: boolean }> {
    try {
      const res = await fetchWithTimeout('/api/reset', { method: 'POST' });
      if (!res.ok) throw new Error('API error');
      const data = (await res.json()) as PortalStatePayload;
      saveLocalFallback(data);
      return { data, backendOnline: true };
    } catch {
      localStorage.removeItem(FALLBACK_STORAGE_KEY);
      const fresh: PortalStatePayload = {
        drives: INITIAL_DRIVES,
        applications: INITIAL_APPLICATIONS,
        screeningTests: INITIAL_SCREENING_TESTS,
        tpoProfile: INITIAL_TPO_PROFILE,
        auditLogs: INITIAL_AUDIT_LOGS,
      };
      saveLocalFallback(fresh);
      return { data: fresh, backendOnline: false };
    }
  },

  async createDrive(drive: CompanyDrive, auditLog: AuditLogEntry): Promise<boolean> {
    try {
      const res = await fetchWithTimeout('/api/drives', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ drive, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async toggleDriveVisibility(
    driveId: string,
    isDisplayedToTpo: boolean,
    auditLog: AuditLogEntry
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(`/api/drives/${driveId}/visibility`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isDisplayedToTpo, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async updateDriveVerification(
    driveId: string,
    verification: CompanyVerification,
    auditLog?: AuditLogEntry
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(`/api/drives/${driveId}/verification`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verification, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async updateOpeningStatus(
    driveId: string,
    status: OpeningDetails['status'],
    auditLog?: AuditLogEntry
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(`/api/drives/${driveId}/opening-status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async updateCompanyPoC(
    driveId: string,
    poc: CompanyPoC,
    auditLog?: AuditLogEntry
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(`/api/drives/${driveId}/poc`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ poc, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async registerStudent(
    application: StudentApplication,
    auditLog: AuditLogEntry
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ application, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async updateApplicationStatus(
    appId: string,
    status: ApplicationStatus,
    screeningScore?: number,
    auditLog?: AuditLogEntry,
    proctoring?: {
      totalViolations: number;
      tabWarnings: number;
      voiceWarnings: number;
      fullscreenWarnings: number;
      violationLogs: string[];
    }
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(`/api/applications/${appId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          screeningScore,
          auditLog,
          ...(proctoring
            ? {
                proctoringViolations: proctoring.totalViolations,
                tabWarnings: proctoring.tabWarnings,
                voiceWarnings: proctoring.voiceWarnings,
                fullscreenWarnings: proctoring.fullscreenWarnings,
                violationLogs: proctoring.violationLogs,
              }
            : {}),
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async tpoRemoveStudent(
    appId: string,
    removedByTpo: TpoRemovalRecord,
    auditLog: AuditLogEntry
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(`/api/applications/${appId}/tpo-remove`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ removedByTpo, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async saveScreeningTest(test: ScreeningTest, auditLog: AuditLogEntry): Promise<boolean> {
    try {
      const res = await fetchWithTimeout('/api/tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ test, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async updateTpoProfile(tpoProfile: TpoProfile, auditLog: AuditLogEntry): Promise<boolean> {
    try {
      const res = await fetchWithTimeout('/api/tpo-profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tpoProfile, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async createCollegeAndTpo(
    college: TpoProfile,
    user: UserAccount,
    auditLog: AuditLogEntry
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout('/api/colleges', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ college, user, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async addStudentsToRoster(
    students: CollegeStudentRecord[],
    auditLog?: AuditLogEntry
  ): Promise<boolean> {
    try {
      const res = await fetchWithTimeout('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ students, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async createBatch(batch: DriveBatch, auditLog: AuditLogEntry): Promise<boolean> {
    try {
      const res = await fetchWithTimeout('/api/batches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ batch, auditLog }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  async updateBatchStatus(batchId: string, status: DriveBatch['status']): Promise<boolean> {
    try {
      const res = await fetchWithTimeout('/api/batches', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ batchId, status }),
      });
      return res.ok;
    } catch {
      return false;
    }
  },
};
