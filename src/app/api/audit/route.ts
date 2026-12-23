import { NextResponse } from 'next/server';
import { readServerDb } from '@/lib/serverDb';

export async function GET() {
  const db = readServerDb();
  return NextResponse.json({ auditLogs: db.auditLogs });
}
