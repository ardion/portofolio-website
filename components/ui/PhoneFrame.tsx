import { ReactNode } from 'react';

interface PhoneFrameProps {
  children?: ReactNode;
  className?: string;
  placeholder?: boolean;
}

export default function PhoneFrame({
  children,
  className = '',
  placeholder = false,
}: PhoneFrameProps) {
  return (
    <div
      className={`relative mx-auto ${className}`}
      style={{ width: 200, height: 400 }}
      role="img"
      aria-label="Android phone mockup"
    >
      {/* Phone outer shell */}
      <div
        className="absolute inset-0 rounded-[36px] border-[3px] border-[var(--border-color)] bg-[var(--bg-surface-2)] shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        style={{
          boxShadow:
            '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05), 0 0 0 1px rgba(0,0,0,0.5)',
        }}
      >
        {/* Side button left */}
        <div className="absolute -left-[4px] top-16 w-[3px] h-8 rounded-l-sm bg-[var(--border-color)]" />
        <div className="absolute -left-[4px] top-28 w-[3px] h-12 rounded-l-sm bg-[var(--border-color)]" />
        {/* Side button right */}
        <div className="absolute -right-[4px] top-20 w-[3px] h-16 rounded-r-sm bg-[var(--border-color)]" />

        {/* Screen bezel */}
        <div className="absolute inset-[4px] rounded-[33px] bg-[var(--bg-primary)] overflow-hidden">
          {/* Status bar */}
          <div className="flex items-center justify-between px-4 pt-2 pb-1">
            <span className="text-[8px] font-mono text-[var(--text-tertiary)]">9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-3 h-1.5 rounded-sm border border-[var(--text-tertiary)] relative">
                <div className="absolute inset-[1px] right-1 bg-[var(--accent)] rounded-[1px]" />
                <div className="absolute -right-[2px] top-[2px] w-[1.5px] h-[4px] bg-[var(--text-tertiary)] rounded-r" />
              </div>
            </div>
          </div>

          {/* Content area */}
          <div className="h-[calc(100%-20px)] w-full overflow-hidden relative">
            {placeholder ? (
              <div className="h-full flex flex-col items-center justify-center gap-3 pb-10">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-subtle)] border border-[rgba(61,220,132,0.2)] flex items-center justify-center">
                  <span className="text-[var(--accent)] font-mono font-bold text-sm">A</span>
                </div>
                <p className="text-[8px] font-mono text-[var(--text-tertiary)] tracking-wider text-center px-4">
                  SCREENSHOT
                  <br />
                  COMING SOON
                </p>
              </div>
            ) : (
              <div className="w-full h-full relative overflow-hidden">
                {children}
              </div>
            )}
          </div>
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full bg-[var(--border-color)]" />
      </div>
    </div>
  );
}
