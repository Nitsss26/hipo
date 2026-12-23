import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export interface BankQuestionItem {
  id: string;
  subject: 'Coding' | 'Logical Reasoning' | 'Quantitative Aptitude' | 'Verbal Ability';
  topic: string;
  subtopic?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  language?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

interface RawJsonlQuestion {
  question_id: string;
  question: string;
  option_1?: string;
  option_2?: string;
  option_3?: string;
  option_4?: string;
  correct_option?: number;
  solution?: string;
  subject?: string;
  topic?: string;
  subtopic?: string;
  difficulty?: string;
  language?: string;
}

let cachedBank: BankQuestionItem[] | null = null;

function loadTechnicalBank(): BankQuestionItem[] {
  if (cachedBank) return cachedBank;

  const bankDir = path.join(process.cwd(), 'src', 'data', 'question-bank');
  const files: {
    file: string;
    subject: BankQuestionItem['subject'];
  }[] = [
    { file: 'coding.jsonl', subject: 'Coding' },
    { file: 'logical-reasoning.jsonl', subject: 'Logical Reasoning' },
    { file: 'quantitative-aptitude.jsonl', subject: 'Quantitative Aptitude' },
    { file: 'verbal-ability.jsonl', subject: 'Verbal Ability' },
  ];

  const items: BankQuestionItem[] = [];

  for (const entry of files) {
    const fullPath = path.join(bankDir, entry.file);
    if (!fs.existsSync(fullPath)) continue;
    const raw = fs.readFileSync(fullPath, 'utf-8');
    const lines = raw.split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      try {
        const q = JSON.parse(trimmed) as RawJsonlQuestion;
        const options = [q.option_1, q.option_2, q.option_3, q.option_4].filter(
          (o): o is string => typeof o === 'string' && o.length > 0
        );
        if (!q.question || options.length < 2 || !q.correct_option) continue;
        const diff =
          q.difficulty === 'Hard' || q.difficulty === 'Medium' ? q.difficulty : 'Easy';
        items.push({
          id: q.question_id,
          subject: entry.subject,
          topic: q.topic || entry.subject,
          subtopic: q.subtopic,
          difficulty: diff,
          language: q.language,
          prompt: q.question,
          options,
          correctIndex: Math.max(0, Math.min(options.length - 1, q.correct_option - 1)),
          explanation: q.solution,
        });
      } catch {
        // skip malformed line
      }
    }
  }

  cachedBank = items;
  return items;
}

function sampleRandom<T>(arr: T[], count: number): T[] {
  if (count <= 0 || arr.length === 0) return [];
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const subject = searchParams.get('subject') || 'all';
  const topic = searchParams.get('topic') || 'all';
  const difficulty = searchParams.get('difficulty') || 'all';
  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit') || 30)));
  const page = Math.max(1, Number(searchParams.get('page') || 1));

  const bank = loadTechnicalBank();

  const subjectCounts = bank.reduce<Record<string, number>>((acc, item) => {
    acc[item.subject] = (acc[item.subject] || 0) + 1;
    return acc;
  }, {});

  const filtered = bank.filter((item) => {
    if (subject !== 'all' && item.subject !== subject) return false;
    if (topic !== 'all' && item.topic !== topic) return false;
    if (difficulty !== 'all' && item.difficulty !== difficulty) return false;
    if (q) {
      const hay = `${item.id} ${item.topic} ${item.subtopic || ''} ${item.prompt}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const topicsForSubject = Array.from(
    new Set(
      bank
        .filter((i) => subject === 'all' || i.subject === subject)
        .map((i) => i.topic)
    )
  ).sort();

  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return NextResponse.json({
    totalBank: bank.length,
    totalFiltered: filtered.length,
    subjectCounts,
    topics: topicsForSubject,
    page,
    limit,
    items,
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      codingCount?: number;
      logicalCount?: number;
      quantCount?: number;
      verbalCount?: number;
      difficulty?: 'all' | 'Easy' | 'Medium' | 'Hard';
    };

    const bank = loadTechnicalBank();
    const diffFilter = (item: BankQuestionItem) =>
      !body.difficulty || body.difficulty === 'all' || item.difficulty === body.difficulty;

    const coding = sampleRandom(
      bank.filter((i) => i.subject === 'Coding' && diffFilter(i)),
      body.codingCount ?? 6
    );
    const logical = sampleRandom(
      bank.filter((i) => i.subject === 'Logical Reasoning' && diffFilter(i)),
      body.logicalCount ?? 3
    );
    const quant = sampleRandom(
      bank.filter((i) => i.subject === 'Quantitative Aptitude' && diffFilter(i)),
      body.quantCount ?? 3
    );
    const verbal = sampleRandom(
      bank.filter((i) => i.subject === 'Verbal Ability' && diffFilter(i)),
      body.verbalCount ?? 3
    );

    return NextResponse.json({
      questions: [...coding, ...logical, ...quant, ...verbal],
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
