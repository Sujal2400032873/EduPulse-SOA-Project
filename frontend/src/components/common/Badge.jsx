import React from 'react';

export function AttendanceBadge({ percentage }) {
  const num = parseFloat(percentage);
  if (isNaN(num)) return null;

  if (num >= 85) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:text-emerald-300 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        Safe ({num}%)
      </span>
    );
  } else if (num >= 75) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 dark:text-amber-300 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
        Monitor ({num}%)
      </span>
    );
  } else {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-800 dark:text-rose-300 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800">
        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
        Shortage ({num}%)
      </span>
    );
  }
}

export function GradeBadge({ grade }) {
  const g = grade?.toUpperCase();
  const colors = {
    'O': 'bg-amber-50 text-amber-800 dark:text-amber-300 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 font-bold',
    'A+': 'bg-emerald-50 text-emerald-800 dark:text-emerald-300 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 font-bold',
    'A': 'bg-blue-50 text-blue-800 dark:text-blue-300 dark:bg-blue-950/50 border-blue-300 dark:border-blue-800 font-bold',
    'B+': 'bg-indigo-50 text-indigo-800 dark:text-indigo-300 dark:bg-indigo-950/50 border-indigo-300 dark:border-indigo-800 font-medium',
    'B': 'bg-slate-100 text-slate-800 dark:text-slate-200 dark:bg-slate-800/60 border-slate-300 dark:border-slate-700 font-medium',
    'F': 'bg-rose-50 text-rose-800 dark:text-rose-300 dark:bg-rose-950/50 border-rose-300 dark:border-rose-800 font-bold',
  };

  return (
    <span className={`inline-block px-2.5 py-0.5 rounded border text-xs ${colors[g] || 'bg-slate-100 text-slate-700 dark:text-slate-200 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'}`}>
      {grade}
    </span>
  );
}
