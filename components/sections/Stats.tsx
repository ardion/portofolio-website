import { profile } from '@/data/profile';

const STATS = [
  {
    value: `${profile.yearsOfExperience} Years`,
    label: 'Android Development',
    detail: 'Professional experience',
  },
  {
    value: 'Multiple',
    label: 'Production Apps',
    detail: 'Shipped & maintained',
  },
  {
    value: 'Kotlin',
    label: 'Primary Language',
    detail: 'Modern coroutines & flows',
  },
  {
    value: 'Android',
    label: 'Primary Platform',
    detail: 'Jetpack & native ecosystem',
  },
];

export default function Stats() {
  return (
    <section className="border-y border-[var(--border-color)] bg-[var(--bg-surface)] py-8 relative">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                  {stat.value}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              </div>
              <span className="font-medium text-sm text-[var(--text-primary)] mt-1">
                {stat.label}
              </span>
              <span className="text-xs text-[var(--text-tertiary)] font-mono mt-0.5">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
