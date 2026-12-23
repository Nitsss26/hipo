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

export async function PATCH(req: Request) {
  const body = await req.json();
  const { studentId, updates, auditLog } = body;
  const db = readServerDb();
  const idx = db.studentRoster.findIndex((s) => s.id === studentId);
  if (idx === -1) return NextResponse.json({ error: 'Student not found' }, { status: 404 });
  db.studentRoster[idx] = { ...db.studentRoster[idx], ...updates };
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);
  return NextResponse.json({ student: db.studentRoster[idx], studentRoster: db.studentRoster });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  let id = searchParams.get('id');
  if (!id) {
    try {
      const body = await req.json();
      id = body.studentId || body.id;
    } catch {
      // ignore
    }
  }
  if (!id) return NextResponse.json({ error: 'Student id is required' }, { status: 400 });
  const db = readServerDb();
  db.studentRoster = db.studentRoster.filter((s) => s.id !== id);
  writeServerDb(db);
  return NextResponse.json({ deletedId: id, studentRoster: db.studentRoster });
}
