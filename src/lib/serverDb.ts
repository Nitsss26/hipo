import fs from 'node:fs';
import path from 'node:path';
import {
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
} from '../data/seedData';
import type {
  AuditLogEntry,
  CollegeStudentRecord,
  CompanyDrive,
  DriveBatch,
  PortalNotification,
  Role,
  ScreeningTest,
  StudentApplication,
  TpoProfile,
  UnmaskRequest,
  UserAccount,
} from '../types/portal';

export interface ServerDbShape {
  tpoProfile: TpoProfile;
  colleges: TpoProfile[];
  users: UserAccount[];
  drives: CompanyDrive[];
  batches: DriveBatch[];
  studentRoster: CollegeStudentRecord[];
  screeningTests: ScreeningTest[];
  applications: StudentApplication[];
  unmaskRequests: UnmaskRequest[];
  notifications: PortalNotification[];
  auditLogs: AuditLogEntry[];
}

const DB_PATH = path.join(process.cwd(), 'server', 'db.json');

export function getDefaultDb(): ServerDbShape {
  return structuredClone({
    tpoProfile: INITIAL_TPO_PROFILE,
    colleges: PARTNER_COLLEGES,
    users: SEEDED_USER_ACCOUNTS,
    drives: INITIAL_DRIVES,
    batches: INITIAL_BATCHES,
    studentRoster: INITIAL_STUDENT_ROSTER,
    screeningTests: INITIAL_SCREENING_TESTS,
    applications: INITIAL_APPLICATIONS,
    unmaskRequests: INITIAL_UNMASK_REQUESTS,
    notifications: INITIAL_NOTIFICATIONS,
    auditLogs: INITIAL_AUDIT_LOGS,
  });
}

export function readServerDb(): ServerDbShape {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const def = getDefaultDb();
      fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
      fs.writeFileSync(DB_PATH, JSON.stringify(def, null, 2), 'utf-8');
      return def;
    }
    const parsed = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
    const def = getDefaultDb();
    return {
      ...def,
      ...parsed,
      colleges: parsed.colleges || def.colleges,
      users: parsed.users || def.users,
      batches: parsed.batches || def.batches,
      studentRoster: parsed.studentRoster || def.studentRoster,
      unmaskRequests: parsed.unmaskRequests || def.unmaskRequests,
      notifications: parsed.notifications || def.notifications,
    };
  } catch {
    return getDefaultDb();
  }
}

export function writeServerDb(data: ServerDbShape): void {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

/**
 * SRS Section 7: Server-side masking serializer so PoC and masked company names
 * are stripped for unauthorized callers when requested via REST endpoints.
 */
export function serializeDriveForRole(
  drive: CompanyDrive,
  role: Role,
  applications: StudentApplication[],
  studentId = ''
): CompanyDrive {
  if (role === 'admin' || role === 'company') {
    return drive;
  }

  // Strip PoC details for Manager, TPO, and Student
  const sanitized: CompanyDrive = {
    ...drive,
    poc: {
      name: 'Restricted (Admin Only)',
      designation: 'Restricted',
      phone: 'Restricted',
      email: 'Restricted',
    },
  };

  const studentRegistered = applications.some(
    (a) => a.driveId === drive.id && a.studentId === studentId
  );
  const anyRegistered = applications.some((a) => a.driveId === drive.id);

  if (role === 'manager') {
    if (drive.maskLevel < 3) {
      sanitized.verification = {
        ...drive.verification,
        cin: 'Confidential (Requires Level 3 Admin Share)',
        gst: 'Confidential (Requires Level 3 Admin Share)',
        hrEmail: 'Confidential (Requires Level 3 Admin Share)',
        realOfficeLocation: `${drive.company.hqCity} (Confidential)`,
      };
    }
    return sanitized;
  }

  const revealedForTpo =
    role === 'tpo' && (drive.isDisplayedToTpo || drive.maskLevel >= 1 || anyRegistered);
  const revealedForStudent =
    role === 'student' && studentRegistered && (drive.maskLevel >= 2 || drive.revealOnStudentRegistration);

  if (!revealedForTpo && !revealedForStudent) {
    sanitized.company = {
      ...drive.company,
      brandName: drive.maskedAlias,
      legalName: drive.maskedAlias,
      website: 'Confidential',
    };
  }

  const fullCorpAllowed = role === 'tpo' && drive.isDisplayedToTpo && drive.maskLevel >= 3;
  if (!fullCorpAllowed) {
    sanitized.company = {
      ...sanitized.company,
      legalName: revealedForTpo || revealedForStudent ? drive.company.brandName : drive.maskedAlias,
      website: 'Confidential',
    };
    sanitized.verification = {
      ...drive.verification,
      cin: 'Confidential (Requires Level 3 Admin Share)',
      gst: 'Confidential (Requires Level 3 Admin Share)',
      hrEmail: 'Confidential (Requires Level 3 Admin Share)',
      realOfficeLocation: `${drive.company.hqCity} (Confidential)`,
    };
  }

  return sanitized;
}
