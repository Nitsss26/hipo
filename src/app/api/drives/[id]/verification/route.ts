import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();
  const db = readServerDb();
  const drive = db.drives.find((d) => d.id === id);
  if (!drive) return NextResponse.json({ error: 'Drive not found' }, { status: 404 });
  drive.verification = { ...drive.verification, ...body.verification };
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json({ drive, auditLogs: db.auditLogs });
}
