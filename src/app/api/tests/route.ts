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

export async function PATCH(req: Request) {
  const body = await req.json();
  const { testId, updates, auditLog } = body;
  const db = readServerDb();
  const idx = db.screeningTests.findIndex((t) => t.id === testId);
  if (idx === -1) return NextResponse.json({ error: 'Screening test not found' }, { status: 404 });

  db.screeningTests[idx] = { ...db.screeningTests[idx], ...updates };
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);
  return NextResponse.json({
    test: db.screeningTests[idx],
    screeningTests: db.screeningTests,
    auditLogs: db.auditLogs,
  });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  let id = searchParams.get('id');
  let auditLog: any = null;
  if (!id) {
    try {
      const body = await req.json();
      id = body.testId || body.id;
      auditLog = body.auditLog;
    } catch {
      // ignore empty body
    }
  }
  if (!id) return NextResponse.json({ error: 'Test id is required' }, { status: 400 });

  const db = readServerDb();
  const target = db.screeningTests.find((t) => t.id === id);
  if (!target) return NextResponse.json({ error: 'Screening test not found' }, { status: 404 });

  db.screeningTests = db.screeningTests.filter((t) => t.id !== id);
  db.drives = db.drives.map((d) =>
    d.screeningTestId === id ? { ...d, screeningTestId: undefined } : d
  );
  if (auditLog) db.auditLogs.unshift(auditLog);
  writeServerDb(db);
  return NextResponse.json({
    deletedId: id,
    screeningTests: db.screeningTests,
    drives: db.drives,
    auditLogs: db.auditLogs,
  });
}
