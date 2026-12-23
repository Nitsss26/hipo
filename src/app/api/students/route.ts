import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function GET() {
  const db = readServerDb();
  return NextResponse.json({ studentRoster: db.studentRoster });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = readServerDb();
  if (Array.isArray(body.students)) {
    db.studentRoster = [...body.students, ...db.studentRoster];
  } else if (body.student) {
    db.studentRoster.unshift(body.student);
  }
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json({ studentRoster: db.studentRoster }, { status: 201 });
}
