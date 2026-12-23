module.exports=["[project]/src/app/api/question-bank/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
;
;
let cachedBank = null;
function loadTechnicalBank() {
    if (cachedBank) return cachedBank;
    const bankDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'src', 'data', 'question-bank');
    const files = [
        {
            file: 'coding.jsonl',
            subject: 'Coding'
        },
        {
            file: 'logical-reasoning.jsonl',
            subject: 'Logical Reasoning'
        },
        {
            file: 'quantitative-aptitude.jsonl',
            subject: 'Quantitative Aptitude'
        },
        {
            file: 'verbal-ability.jsonl',
            subject: 'Verbal Ability'
        }
    ];
    const items = [];
    for (const entry of files){
        const fullPath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(bankDir, entry.file);
        if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].existsSync(fullPath)) continue;
        const raw = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["default"].readFileSync(fullPath, 'utf-8');
        const lines = raw.split(/\r?\n/);
        for (const line of lines){
            const trimmed = line.trim();
            if (!trimmed) continue;
            try {
                const q = JSON.parse(trimmed);
                const options = [
                    q.option_1,
                    q.option_2,
                    q.option_3,
                    q.option_4
                ].filter((o)=>typeof o === 'string' && o.length > 0);
                if (!q.question || options.length < 2 || !q.correct_option) continue;
                const diff = q.difficulty === 'Hard' || q.difficulty === 'Medium' ? q.difficulty : 'Easy';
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
                    explanation: q.solution
                });
            } catch  {
            // skip malformed line
            }
        }
    }
    cachedBank = items;
    return items;
}
function sampleRandom(arr, count) {
    if (count <= 0 || arr.length === 0) return [];
    const copy = [
        ...arr
    ];
    for(let i = copy.length - 1; i > 0; i -= 1){
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [
            copy[j],
            copy[i]
        ];
    }
    return copy.slice(0, Math.min(count, copy.length));
}
async function GET(req) {
    const { searchParams } = new URL(req.url);
    const subject = searchParams.get('subject') || 'all';
    const topic = searchParams.get('topic') || 'all';
    const difficulty = searchParams.get('difficulty') || 'all';
    const q = (searchParams.get('q') || '').trim().toLowerCase();
    const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit') || 30)));
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    const bank = loadTechnicalBank();
    const subjectCounts = bank.reduce((acc, item)=>{
        acc[item.subject] = (acc[item.subject] || 0) + 1;
        return acc;
    }, {});
    const filtered = bank.filter((item)=>{
        if (subject !== 'all' && item.subject !== subject) return false;
        if (topic !== 'all' && item.topic !== topic) return false;
        if (difficulty !== 'all' && item.difficulty !== difficulty) return false;
        if (q) {
            const hay = `${item.id} ${item.topic} ${item.subtopic || ''} ${item.prompt}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
    const topicsForSubject = Array.from(new Set(bank.filter((i)=>subject === 'all' || i.subject === subject).map((i)=>i.topic))).sort();
    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        totalBank: bank.length,
        totalFiltered: filtered.length,
        subjectCounts,
        topics: topicsForSubject,
        page,
        limit,
        items
    });
}
async function POST(req) {
    try {
        const body = await req.json();
        const bank = loadTechnicalBank();
        const diffFilter = (item)=>!body.difficulty || body.difficulty === 'all' || item.difficulty === body.difficulty;
        const coding = sampleRandom(bank.filter((i)=>i.subject === 'Coding' && diffFilter(i)), body.codingCount ?? 6);
        const logical = sampleRandom(bank.filter((i)=>i.subject === 'Logical Reasoning' && diffFilter(i)), body.logicalCount ?? 3);
        const quant = sampleRandom(bank.filter((i)=>i.subject === 'Quantitative Aptitude' && diffFilter(i)), body.quantCount ?? 3);
        const verbal = sampleRandom(bank.filter((i)=>i.subject === 'Verbal Ability' && diffFilter(i)), body.verbalCount ?? 3);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            questions: [
                ...coding,
                ...logical,
                ...quant,
                ...verbal
            ]
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Invalid request body'
        }, {
            status: 400
        });
    }
}
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/fs [external] (fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0c3q_wyb3vzuw._.js.map