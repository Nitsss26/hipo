import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function GET() {
  const db = readServerDb();
  return NextResponse.json({ screeningTests: db.screeningTests });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = readServerDb();
  db.screeningTests = [
    body.test,
    ...db.screeningTests.filter((t) => t.driveId !== body.test.driveId),
  ];
  const drive = db.drives.find((d) => d.id === body.test.driveId);
  if (drive) drive.screeningTestId = body.test.id;
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json(
    { screeningTests: db.screeningTests, drives: db.drives, auditLogs: db.auditLogs },
    { status: 201 }
  );
}
