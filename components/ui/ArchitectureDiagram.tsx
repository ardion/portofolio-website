interface Layer {
  name: string;
  description: string;
  color?: 'accent' | 'dim' | 'muted';
}

interface ArchitectureDiagramProps {
  layers: Layer[];
  compact?: boolean;
}

export default function ArchitectureDiagram({
  layers,
  compact = false,
}: ArchitectureDiagramProps) {
  const colorMap = {
    accent: {
      border: 'border-[rgba(61,220,132,0.4)]',
      bg: 'bg-[rgba(61,220,132,0.06)]',
      label: 'text-[var(--accent)]',
    },
    dim: {
      border: 'border-[rgba(61,220,132,0.2)]',
      bg: 'bg-[var(--bg-surface-2)]',
      label: 'text-[var(--text-secondary)]',
    },
    muted: {
      border: 'border-[var(--border-color)]',
      bg: 'bg-[var(--bg-surface)]',
      label: 'text-[var(--text-tertiary)]',
    },
  };

  return (
    <div className="flex flex-col items-center gap-0">
      {layers.map((layer, i) => {
        const colorKey = layer.color ?? (i === 0 ? 'accent' : i === 1 ? 'dim' : 'muted');
        const colors = colorMap[colorKey];
        const isLast = i === layers.length - 1;

        return (
          <div key={layer.name} className="flex flex-col items-center w-full">
            {/* Layer box */}
            <div
              className={`w-full rounded-lg border ${colors.border} ${colors.bg} ${compact ? 'px-4 py-3' : 'px-6 py-4'} text-center transition-all duration-200 hover:border-[rgba(61,220,132,0.4)]`}
            >
              <p className={`font-semibold ${compact ? 'text-sm' : 'text-base'} ${colors.label}`}>
                {layer.name}
              </p>
              {!compact && layer.description && (
                <p className="text-[11px] text-[var(--text-tertiary)] font-mono mt-1 leading-tight">
                  {layer.description}
                </p>
              )}
            </div>

            {/* Connector arrow */}
            {!isLast && (
              <div className="flex flex-col items-center my-1" aria-hidden="true">
                <div
                  className="w-px h-5"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(61,220,132,0.6), rgba(61,220,132,0.2))',
                  }}
                />
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path
                    d="M1 1L5 5L9 1"
                    stroke="rgba(61,220,132,0.5)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
