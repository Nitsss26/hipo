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
  if (body.status) batch.status = body.status;
  if (body.batchName) batch.batchName = body.batchName;
  if (body.driveDate) batch.driveDate = body.driveDate;
  if (body.maxSeats !== undefined) batch.maxSeats = body.maxSeats;
  if (Array.isArray(body.targetColleges)) batch.targetColleges = body.targetColleges;
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json({ batch, batches: db.batches });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  let id = searchParams.get('id');
  if (!id) {
    try {
      const body = await req.json();
      id = body.batchId || body.id;
    } catch {
      // ignore
    }
  }
  if (!id) return NextResponse.json({ error: 'Batch id is required' }, { status: 400 });
  const db = readServerDb();
  db.batches = db.batches.filter((b) => b.id !== id);
  writeServerDb(db);
  return NextResponse.json({ deletedId: id, batches: db.batches });
}
