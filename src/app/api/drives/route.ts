import { NextResponse } from 'next/server';
import { readServerDb, serializeDriveForRole, writeServerDb } from '@/lib/serverDb';
import type { Role } from '@/types/portal';

export async function GET(req: Request) {
  const role = (req.headers.get('x-role') as Role) || 'admin';
  const studentId = req.headers.get('x-student-id') || '';
  const db = readServerDb();
  const drives = db.drives.map((d) => serializeDriveForRole(d, role, db.applications, studentId));
  return NextResponse.json({ drives });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = readServerDb();
  db.drives.unshift(body.drive);
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json({ drive: body.drive, auditLogs: db.auditLogs }, { status: 201 });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { driveId, updates, auditLog } = body;
  const db = readServerDb();
  const idx = db.drives.findIndex((d) => d.id === driveId);
  if (idx === -1) return NextResponse.json({ error: 'Drive not found' }, { status: 404 });

  db.drives[idx] = {
    ...db.drives[idx],
    ...updates,
    company: updates?.company ? { ...db.drives[idx].company, ...updates.company } : db.drives[idx].company,
    opening: updates?.opening ? { ...db.drives[idx].opening, ...updates.opening } : db.drives[idx].opening,
  };
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);
  return NextResponse.json({ drive: db.drives[idx], drives: db.drives, auditLogs: db.auditLogs });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  let id = searchParams.get('id');
  let auditLog: any = null;
  if (!id) {
    try {
      const body = await req.json();
      id = body.driveId || body.id;
      auditLog = body.auditLog;
    } catch {
      // ignore empty body
    }
  }
  if (!id) return NextResponse.json({ error: 'Drive id is required' }, { status: 400 });

  const db = readServerDb();
  const exists = db.drives.some((d) => d.id === id);
  if (!exists) return NextResponse.json({ error: 'Drive not found' }, { status: 404 });

  db.drives = db.drives.filter((d) => d.id !== id);
  db.screeningTests = db.screeningTests.filter((t) => t.driveId !== id);
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);
  return NextResponse.json({ deletedId: id, drives: db.drives, screeningTests: db.screeningTests, auditLogs: db.auditLogs });
}
