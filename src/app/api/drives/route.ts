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
