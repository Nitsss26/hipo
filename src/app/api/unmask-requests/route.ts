import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function GET() {
  const db = readServerDb();
  return NextResponse.json({ unmaskRequests: db.unmaskRequests });
}

function canRaiseUnmask(role?: string, subRole?: string): boolean {
  if (role === 'tpo') return true;
  if (role === 'manager') {
    return subRole !== 'Operation Manager' && subRole !== 'OM';
  }
  return false;
}

export async function POST(req: Request) {
  const body = await req.json();
  const { driveId, reason, requesterRole, requesterSubRole, requesterName, request, notification, auditLog } = body;

  if (!canRaiseUnmask(requesterRole, requesterSubRole)) {
    return NextResponse.json(
      { error: 'Hierarchy restriction: Only Head of Institute and TPOs can raise company unmask requests.' },
      { status: 403 }
    );
  }

  const db = readServerDb();
  const drive = db.drives.find((d) => d.id === driveId);
  if (!drive) {
    return NextResponse.json({ error: 'Drive not found' }, { status: 404 });
  }

  const newReq = request || {
    id: `unmask-${Date.now()}`,
    driveId,
    driveCode: drive.opening.driveCode,
    requestedBy: `${requesterName || 'User'} (${requesterSubRole || requesterRole?.toUpperCase()})`,
    reason: String(reason || '').trim(),
    status: 'Pending' as const,
    createdAt: new Date().toISOString(),
  };

  db.unmaskRequests.unshift(newReq);
  if (notification) db.notifications.unshift(notification);
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);

  return NextResponse.json({
    request: newReq,
    unmaskRequests: db.unmaskRequests,
    notifications: db.notifications,
    auditLogs: db.auditLogs,
  });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { reqId, approve, actorRole, auditLog, notification } = body;

  if (actorRole && actorRole !== 'admin') {
    return NextResponse.json(
      { error: 'Only Admin can approve or reject unmask requests.' },
      { status: 403 }
    );
  }

  const db = readServerDb();
  const targetReq = db.unmaskRequests.find((r) => r.id === reqId);
  if (!targetReq) {
    return NextResponse.json({ error: 'Unmask request not found' }, { status: 404 });
  }

  db.unmaskRequests = db.unmaskRequests.map((r) =>
    r.id === reqId ? { ...r, status: approve ? 'Approved' : 'Rejected' } : r
  );

  if (approve) {
    db.drives = db.drives.map((d) =>
      d.id === targetReq.driveId
        ? { ...d, maskLevel: Math.max(d.maskLevel, 1) as 0 | 1 | 2 | 3, isDisplayedToTpo: true }
        : d
    );
  }

  if (notification) db.notifications.unshift(notification);
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);

  return NextResponse.json({
    unmaskRequests: db.unmaskRequests,
    drives: db.drives,
    auditLogs: db.auditLogs,
    notifications: db.notifications,
  });
}
