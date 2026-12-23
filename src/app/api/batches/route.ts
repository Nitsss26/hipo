import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function GET() {
  const db = readServerDb();
  return NextResponse.json({ batches: db.batches });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = readServerDb();
  db.batches.unshift(body.batch);
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json({ batches: db.batches }, { status: 201 });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const db = readServerDb();
  const batch = db.batches.find((b) => b.id === body.batchId);
  if (!batch) return NextResponse.json({ error: 'Batch not found' }, { status: 404 });
  batch.status = body.status;
  writeServerDb(db);
  return NextResponse.json({ batch });
}
