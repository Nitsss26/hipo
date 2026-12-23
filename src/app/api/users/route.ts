import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';
import type { RolePermissions, UserAccount } from '@/types/portal';

function sanitizePermissionsByHierarchy(
  role: UserAccount['role'],
  subRole: string | undefined,
  perms?: Partial<RolePermissions>
): RolePermissions {
  const isOM = role === 'manager' && (subRole === 'Operation Manager' || subRole === 'OM');
  const isHoI = role === 'manager' && !isOM;

  const defaults: RolePermissions = {
    canAddStudents: role === 'admin' || role === 'manager' || role === 'tpo',
    canRemoveStudents: role === 'admin' || isHoI || role === 'tpo',
    canVerifyBacklogs: role === 'admin' || role === 'manager' || role === 'tpo',
    canRequestUnmask: !isOM && (role === 'admin' || isHoI || role === 'tpo'),
    canViewUnmaskedCompanies: role === 'admin' || isHoI || role === 'company',
    canExportReports: role === 'admin' || role === 'manager' || role === 'tpo',
  };

  return {
    ...defaults,
    ...perms,
    // Hierarchy lock: Operation Managers can never raise unmask requests
    canRequestUnmask: isOM ? false : perms?.canRequestUnmask ?? defaults.canRequestUnmask,
  };
}

export async function GET() {
  const db = readServerDb();
  return NextResponse.json({ users: db.users });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { actorRole, user, auditLog } = body as {
    actorRole?: string;
    user: Omit<UserAccount, 'id'> & { id?: string };
    auditLog?: any;
  };

  if (actorRole && actorRole !== 'admin') {
    return NextResponse.json({ error: 'Only Admin can create portal users.' }, { status: 403 });
  }

  if (!user?.name?.trim() || !user?.email?.trim() || !user?.role) {
    return NextResponse.json({ error: 'Name, email, and role are required.' }, { status: 400 });
  }

  const db = readServerDb();
  const normalizedEmail = user.email.trim().toLowerCase();
  if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
  }

  const createdUser: UserAccount = {
    id: user.id || `usr-${Date.now()}`,
    name: user.name.trim(),
    email: normalizedEmail,
    password: user.password?.trim() || 'password123',
    role: user.role,
    subRole: user.subRole,
    status: user.status || 'Active',
    collegeCode: user.collegeCode,
    companyId: user.companyId,
    assignedColleges: user.assignedColleges?.length
      ? user.assignedColleges
      : user.collegeCode
      ? [user.collegeCode]
      : undefined,
    permissions: sanitizePermissionsByHierarchy(user.role, user.subRole, user.permissions),
  };

  db.users.push(createdUser);
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);

  return NextResponse.json({ user: createdUser, users: db.users, auditLogs: db.auditLogs });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { actorRole, userId, updates, auditLog } = body as {
    actorRole?: string;
    userId: string;
    updates: Partial<UserAccount>;
    auditLog?: any;
  };

  if (actorRole && actorRole !== 'admin') {
    return NextResponse.json({ error: 'Only Admin can modify user permissions or status.' }, { status: 403 });
  }

  const db = readServerDb();
  const existing = db.users.find((u) => u.id === userId);
  if (!existing) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const nextRole = updates.role ?? existing.role;
  const nextSubRole = updates.subRole ?? existing.subRole;
  const nextPermissions = sanitizePermissionsByHierarchy(
    nextRole,
    nextSubRole,
    updates.permissions ? { ...existing.permissions, ...updates.permissions } : existing.permissions
  );

  const updatedUser: UserAccount = {
    ...existing,
    ...updates,
    role: nextRole,
    subRole: nextSubRole,
    permissions: nextPermissions,
  };

  db.users = db.users.map((u) => (u.id === userId ? updatedUser : u));
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);

  return NextResponse.json({ user: updatedUser, users: db.users, auditLogs: db.auditLogs });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  let userId = searchParams.get('id');
  let actorRole: string | undefined;
  let auditLog: any;
  if (!userId) {
    try {
      const body = await req.json();
      userId = body.userId || body.id;
      actorRole = body.actorRole;
      auditLog = body.auditLog;
    } catch {
      // ignore
    }
  }
  if (actorRole && actorRole !== 'admin') {
    return NextResponse.json({ error: 'Only Admin can delete portal users.' }, { status: 403 });
  }
  if (!userId) return NextResponse.json({ error: 'userId is required' }, { status: 400 });
  if (userId === 'usr-admin') {
    return NextResponse.json({ error: 'Primary Admin account cannot be deleted.' }, { status: 400 });
  }

  const db = readServerDb();
  const exists = db.users.some((u) => u.id === userId);
  if (!exists) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  db.users = db.users.filter((u) => u.id !== userId);
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);
  return NextResponse.json({ deletedId: userId, users: db.users, auditLogs: db.auditLogs });
}
