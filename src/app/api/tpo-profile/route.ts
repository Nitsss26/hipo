import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function PUT(req: Request) {
  const body = await req.json();
  const db = readServerDb();
  db.tpoProfile = body.tpoProfile;
  db.colleges = db.colleges.map((c) =>
    c.collegeCode === body.tpoProfile.collegeCode ? body.tpoProfile : c
  );
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json({ tpoProfile: db.tpoProfile, auditLogs: db.auditLogs });
}
