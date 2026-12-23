import { NextResponse } from 'next/server';
import { getDefaultDb, writeServerDb } from '@/lib/serverDb';

export async function POST() {
  const fresh = getDefaultDb();
  writeServerDb(fresh);
  return NextResponse.json(fresh);
}
