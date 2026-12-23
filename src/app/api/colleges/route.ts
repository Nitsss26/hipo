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
