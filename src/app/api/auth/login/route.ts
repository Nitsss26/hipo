import { NextResponse } from 'next/server';
import { readServerDb } from '@/lib/serverDb';

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body || {};
  const db = readServerDb();
  const user = db.users.find(
    (u) => u.email.toLowerCase() === String(email || '').trim().toLowerCase() && u.password === password
  );
  if (!user) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }
  if (user.status !== 'Active') {
    return NextResponse.json({ error: `Account is ${user.status}` }, { status: 403 });
  }
  return NextResponse.json({ user });
}
