import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function GET() {
  const db = readServerDb();
  return NextResponse.json({ colleges: db.colleges });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = readServerDb();
  if (body.college) db.colleges.push(body.college);
  if (body.user) db.users.push(body.user);
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json({ colleges: db.colleges, users: db.users }, { status: 201 });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const { collegeCode, updates, auditLog } = body;
  const db = readServerDb();
  const idx = db.colleges.findIndex((c) => c.collegeCode === collegeCode);
  if (idx === -1) return NextResponse.json({ error: 'College not found' }, { status: 404 });
  db.colleges[idx] = { ...db.colleges[idx], ...updates };
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);
  return NextResponse.json({ college: db.colleges[idx], colleges: db.colleges });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  let code = searchParams.get('collegeCode');
  if (!code) {
    try {
      const body = await req.json();
      code = body.collegeCode;
    } catch {
      // ignore
    }
  }
  if (!code) return NextResponse.json({ error: 'collegeCode is required' }, { status: 400 });
  const db = readServerDb();
  db.colleges = db.colleges.filter((c) => c.collegeCode !== code);
  writeServerDb(db);
  return NextResponse.json({ deletedCode: code, colleges: db.colleges });
}
