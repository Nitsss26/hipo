import type {
  CompanyDrive,
  Role,
  StudentApplication,
  VerificationBadge,
  VerificationChecks,
} from '../types/portal';

/**
 * SRS Section 5.3 Weighted Verification Scoring (Total 100):
 * CIN (25) + GST (20) + Employee Count (15) + HR Email (15) + Years Est (10) + Real Office (15)
 */
export function computeVerificationScore(checks: VerificationChecks): {
  score: number;
  recommendedBadge: VerificationBadge;
} {
  let score = 0;
  if (checks.cinVerified) score += 25;
  if (checks.gstVerified) score += 20;
  if (checks.employeeCountVerified) score += 15;
  if (checks.hrDomainVerified) score += 15;
  if (checks.establishmentVerified) score += 10;
  if (checks.officeLocationVerified) score += 15;

  const mandatoryFourPassed =
    checks.cinVerified &&
    checks.gstVerified &&
    checks.hrDomainVerified &&
    checks.officeLocationVerified;

  let recommendedBadge: VerificationBadge = 'none';
  if (score >= 85 && mandatoryFourPassed) {
    recommendedBadge = 'gold';
  } else if (score >= 60) {
    recommendedBadge = 'silver';
  }

  return { score, recommendedBadge };
}

export function isCompanyNameVisible(
  drive: CompanyDrive,
  role: Role,
  applications: StudentApplication[],
  currentStudentId: string,
  subRole?: string
): { visible: boolean; reason: string } {
  if (role === 'admin') {
    return { visible: true, reason: 'Admin Full Access' };
  }
  if (role === 'manager') {
    const isOm = subRole === 'OM' || subRole === 'Operation Manager';
    if (isOm) {
      if (drive.visibleToOm === true) {
        return { visible: true, reason: 'Admin Granted Operation Manager Visibility' };
      }
      return { visible: false, reason: 'Level 0 Masked · Restricted by Admin for Operation Manager' };
    }
    if (drive.visibleToManager === true) {
      return { visible: true, reason: 'Admin Granted Head of Institute Visibility' };
    }
    return { visible: false, reason: 'Level 0 Masked · Restricted by Admin for Head of Institute' };
  }
  if (role === 'company') {
    return { visible: true, reason: 'Employer Self-Service' };
  }

  const studentRegistered = applications.some(
    (app) => app.driveId === drive.id && app.studentId === currentStudentId
  );

  if (role === 'student') {
    if (studentRegistered && (drive.maskLevel >= 2 || drive.revealOnStudentRegistration)) {
      return { visible: true, reason: 'Revealed Post-Registration (Level 2)' };
    }
    return { visible: false, reason: 'Masked until you register for this drive' };
  }

  // TPO Role (Level 1+ or student registered)
  if (drive.isDisplayedToTpo || drive.maskLevel >= 1) {
    return { visible: true, reason: `Displayed to TPO by Admin (Level ${drive.maskLevel || 1})` };
  }

  const anyStudentRegistered = applications.some((app) => app.driveId === drive.id);
  if (drive.revealOnStudentRegistration && anyStudentRegistered) {
    return { visible: true, reason: 'Revealed after Student Registration' };
  }

  return {
    visible: false,
    reason: 'Level 0 Masked by GoG Admin until TPO reveal or student registration',
  };
}

export function canViewCompanyPoC(role: Role): boolean {
  return role === 'admin';
}

export function canViewFullCorporateDetails(
  drive: CompanyDrive,
  role: Role,
  subRole?: string
): boolean {
  if (role === 'admin' || role === 'company') return true;
  if (role === 'student') return false;
  if (drive.maskLevel < 3) return false;
  if (role === 'tpo') return drive.isDisplayedToTpo;
  if (role === 'manager') {
    const isOm = subRole === 'OM' || subRole === 'Operation Manager';
    return isOm ? drive.visibleToOm === true : drive.visibleToManager === true;
  }
  return false;
}

export function getDisplayCompanyName(
  drive: CompanyDrive,
  role: Role,
  applications: StudentApplication[],
  currentStudentId: string,
  subRole?: string
): string {
  const { visible } = isCompanyNameVisible(drive, role, applications, currentStudentId, subRole);
  return visible ? drive.company.brandName : drive.maskedAlias;
}

export function formatDateShort(isoOrDate: string): string {
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function exportToCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const escapeCell = (val: string | number) => {
    const s = String(val ?? '');
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };
  const csv = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
