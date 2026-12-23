import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function GET() {
  const db = readServerDb();
  return NextResponse.json({ applications: db.applications });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = readServerDb();
  const exists = db.applications.some(
    (a) => a.driveId === body.application.driveId && a.studentId === body.application.studentId
  );
  if (!exists) {
    db.applications.unshift(body.application);
    if (body.auditLog) db.auditLogs.unshift(body.auditLog);
    writeServerDb(db);
  }
  return NextResponse.json({ applications: db.applications, auditLogs: db.auditLogs }, { status: 201 });
}
