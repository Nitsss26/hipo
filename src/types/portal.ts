export type Role = 'admin' | 'manager' | 'tpo' | 'student' | 'company';

export type AdminSubRole = 'Founder' | 'Placement Head';
export type ManagerSubRole = 'AD' | 'HoI' | 'OM';

export type VerificationBadge = 'gold' | 'silver' | 'none';

/**
 * SRS Section 4 Masking Levels:
 * 0 = Masked (alias only)
 * 1 = Name visible to TPO
 * 2 = Name visible to registered students (and TPO if allowed)
 * 3 = Full details except PoC
 */
export type MaskLevel = 0 | 1 | 2 | 3;

export interface RolePermissions {
  canAddStudents: boolean;
  canRemoveStudents: boolean;
  canVerifyBacklogs: boolean;
  canRequestUnmask: boolean;
  canViewUnmaskedCompanies: boolean;
  canExportReports: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  subRole?: string;
  status: 'Active' | 'Suspended' | 'Pending';
  collegeCode?: string;
  companyId?: string;
  /** Managers are allotted 3-4 colleges; OMs & TPOs are mapped to 1+ colleges */
  assignedColleges?: string[];
  permissions?: RolePermissions;
}

export interface DriveBatch {
  id: string;
  driveId: string;
  batchName: string;
  targetColleges: string[];
  driveDate: string;
  maxSeats: number;
  status: 'Scheduled' | 'Ongoing' | 'Completed';
}

export interface CollegeStudentRecord {
  id: string;
  collegeCode: string;
  collegeName: string;
  rollNo: string;
  name: string;
  fatherName?: string;
  branch: string;
  semester: number;
  cgpa: number;
  hasActiveBacklogs?: boolean;
  backlogs: number;
  backlogVerifiedByTpo?: boolean;
  backlogVerifiedByName?: string;
  blacklisted?: boolean;
  blacklistReason?: string;
  graduationYear: number;
  email: string;
  phone: string;
  skills: string[];
  passportPhotoUrl?: string;
  marksheet10Name?: string;
  marksheet12Name?: string;
  lastSemResultName?: string;
}

export interface CompanyPoC {
  name: string;
  designation: string;
  phone: string;
  email: string;
  whatsapp?: string;
  linkedin?: string;
  escalationName?: string;
  escalationPhone?: string;
}

export interface VerificationChecks {
  cinVerified: boolean;
  gstVerified: boolean;
  employeeCountVerified: boolean;
  hrDomainVerified: boolean;
  establishmentVerified: boolean;
  officeLocationVerified: boolean;
}

export interface CompanyVerification {
  cin: string;
  gst: string;
  employeeCount: string;
  employeeSource: 'LinkedIn' | 'EPFO' | 'AmbitionBox' | 'Self-Declared';
  hrEmail: string;
  yearsOfEstablishment: number;
  realOfficeLocation: string;
  checks: VerificationChecks;
  score: number;
  badge: VerificationBadge;
  lastAuditedBy: string;
  auditNotes: string;
  evidenceUrl?: string;
}

export interface CompanyDetails {
  legalName: string;
  brandName: string;
  sector: string;
  website: string;
  companySize: string;
  hqCity: string;
  about: string;
}

export interface OpeningDetails {
  driveCode: string;
  roleTitle: string;
  department: string;
  ctcTotalLpa: number;
  ctcBaseLpa: number;
  stipendMonthly?: number;
  jobType: 'Full-Time' | 'Intern + PPO' | 'Internship';
  workMode: 'On-site' | 'Hybrid' | 'Remote';
  locations: string[];
  openPositions: number;
  minCgpa: number;
  allowedBranches: string[];
  maxBacklogs: number;
  graduationYear: number;
  requiredSkills: string[];
  rounds: string[];
  registrationDeadline: string;
  driveDate: string;
  status: 'Active' | 'Upcoming' | 'Closed';
}

export interface CompanyDrive {
  id: string;
  maskedAlias: string;
  maskLevel: MaskLevel;
  /** Granular Admin visibility toggles per role (all default false = masked) */
  visibleToManager?: boolean;
  visibleToOm?: boolean;
  /** Legacy/quick toggle synced with maskLevel >= 1 */
  isDisplayedToTpo: boolean;
  revealOnStudentRegistration: boolean;
  /** Admin approval gate for recruiter-submitted drives */
  approvalStatus?: 'Pending' | 'Approved' | 'Rejected';
  /** TPO must verify a rolled-out drive before it becomes visible to students */
  tpoApproved?: boolean;
  submittedByRole?: 'admin' | 'company';
  company: CompanyDetails;
  verification: CompanyVerification;
  poc: CompanyPoC;
  opening: OpeningDetails;
  screeningTestId?: string;
  createdAt: string;
}

export interface ScreeningQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  topic: string;
  explanation?: string;
}

export interface ScreeningTest {
  id: string;
  driveId: string;
  title: string;
  createdByRole: 'company' | 'manager';
  createdByName: string;
  durationMinutes: number;
  passingPercentage: number;
  negativeMarking?: boolean;
  sharedWithStudents?: boolean;
  scheduledDate?: string;
  scheduledTime?: string;
  isProctored?: boolean;
  proctoringMode?: string;
  /** Anti-leak: only Admin or Recruiter can reveal scores/answers to TPO/students */
  scoresPublished?: boolean;
  answersVisibleToStaff?: boolean;
  answersVisibleAfterTest?: boolean;
  questions: ScreeningQuestion[];
  createdAt: string;
}

export type ApplicationStatus =
  | 'Registered'
  | 'Screening Passed'
  | 'Screening Failed'
  | 'Shortlisted'
  | 'Interviewing'
  | 'Offered'
  | 'Removed by TPO';

export type RemovalReasonCategory =
  | 'Already Placed (Dream Offer)'
  | 'Academic / Attendance Hold'
  | 'Disciplinary Action'
  | 'Eligibility Mismatch'
  | 'Student Withdrew';

export interface TpoRemovalRecord {
  tpoName: string;
  collegeName: string;
  category: RemovalReasonCategory;
  reason: string;
  removedAt: string;
}

export interface StudentApplication {
  id: string;
  driveId: string;
  studentId: string;
  studentName: string;
  fatherName?: string;
  rollNo: string;
  collegeName: string;
  branch: string;
  semester?: number;
  cgpa: number;
  hasActiveBacklogs?: boolean;
  backlogs: number;
  backlogVerifiedByTpo?: boolean;
  graduationYear: number;
  email: string;
  phone: string;
  skills: string[];
  passportPhotoUrl?: string;
  marksheet10Name?: string;
  marksheet12Name?: string;
  lastSemResultName?: string;
  status: ApplicationStatus;
  appliedBy?: 'Student' | 'TPO' | 'Manager';
  registeredAt: string;
  screeningScore?: number;
  tabWarnings?: number;
  voiceWarnings?: number;
  fullscreenWarnings?: number;
  proctoringViolations?: number;
  violationLogs?: string[];
  removedByTpo?: TpoRemovalRecord;
}

export interface TpoProfile {
  tpoName: string;
  designation: string;
  collegeName: string;
  collegeCode: string;
  collegeLogoColor: string;
  logoUrl?: string;
  email: string;
  phone: string;
  city: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  fatherName: string;
  rollNo: string;
  collegeName: string;
  collegeCode?: string;
  branch: string;
  semester: number;
  cgpa: number;
  hasActiveBacklogs: boolean;
  backlogs: number;
  backlogVerifiedByTpo: boolean;
  backlogVerifiedByName?: string;
  graduationYear: number;
  email: string;
  phone: string;
  resumeUrl: string;
  passportPhotoUrl?: string;
  passportPhotoName?: string;
  marksheet10Name?: string;
  marksheet12Name?: string;
  lastSemResultName?: string;
  profileCompleteness: number;
  skills: string[];
}

export interface UnmaskRequest {
  id: string;
  driveId: string;
  driveCode: string;
  requestedBy: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
}

export interface PortalNotification {
  id: string;
  targetRole: Role | 'all';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorRole: Role;
  actorName: string;
  action: string;
  target: string;
  details: string;
}
