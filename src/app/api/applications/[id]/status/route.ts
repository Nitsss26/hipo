import { NextResponse } from 'next/server';
import { readServerDb, writeServerDb } from '@/lib/serverDb';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();
  const db = readServerDb();
  const app = db.applications.find((a) => a.id === id);
  if (!app) return NextResponse.json({ error: 'Application not found' }, { status: 404 });
  app.status = body.status;
  if (body.screeningScore !== undefined) app.screeningScore = body.screeningScore;
  if (body.proctoringViolations !== undefined) app.proctoringViolations = body.proctoringViolations;
  if (body.tabWarnings !== undefined) app.tabWarnings = body.tabWarnings;
  if (body.voiceWarnings !== undefined) app.voiceWarnings = body.voiceWarnings;
  if (body.fullscreenWarnings !== undefined) app.fullscreenWarnings = body.fullscreenWarnings;
  if (Array.isArray(body.violationLogs)) app.violationLogs = body.violationLogs;
  if (body.auditLog) db.auditLogs.unshift(body.auditLog);
  writeServerDb(db);
  return NextResponse.json({ application: app, auditLogs: db.auditLogs });
}
