import { ReactNode } from 'react';

interface WindowFrameProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export default function WindowFrame({
  children,
  title = 'Application Preview',
  className = '',
}: WindowFrameProps) {
  return (
    <div
      className={`rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] overflow-hidden shadow-2xl ${className}`}
    >
      {/* Window Titlebar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border-color)] bg-[var(--bg-surface-2)]">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <span className="font-mono text-[10px] text-[var(--text-tertiary)] truncate px-2 max-w-[200px]">
          {title}
        </span>
        <div className="w-8" />
      </div>

      {/* Content Area */}
      <div className="relative w-full bg-[var(--bg-primary)] overflow-hidden">
        {children}
      </div>
    </div>
  );
}
