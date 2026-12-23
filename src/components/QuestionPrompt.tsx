import React from 'react';

export const QuestionPrompt: React.FC<{
  prompt: string;
  className?: string;
}> = ({ prompt, className = '' }) => {
  // Split markdown fenced code blocks (```lang\n...\n```) from prose
  const parts = prompt.split(/(```[\s\S]*?```)/g);

  return (
    <div className={`space-y-2.5 ${className}`}>
      {parts.map((part, idx) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const inner = part.slice(3, -3);
          const firstNewline = inner.indexOf('\n');
          const lang = firstNewline > -1 ? inner.slice(0, firstNewline).trim() : '';
          const code = firstNewline > -1 ? inner.slice(firstNewline + 1) : inner;

          return (
            <div
              key={idx}
              className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900 text-slate-100 text-xs"
            >
              {lang && (
                <div className="px-3 py-1 bg-slate-800 border-b border-slate-700 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  {lang}
                </div>
              )}
              <pre className="p-3.5 overflow-x-auto font-mono leading-relaxed whitespace-pre">
                <code>{code.trim()}</code>
              </pre>
            </div>
          );
        }
        const trimmed = part.trim();
        if (!trimmed) return null;
        return (
          <p key={idx} className="leading-relaxed whitespace-pre-line">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
};
