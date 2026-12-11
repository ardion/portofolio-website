import {
  siAndroid,
  siCodeigniter,
  siFigma,
  siFirebase,
  siGithub,
  siGmail,
  siJavascript,
  siJetpackcompose,
  siKotlin,
  siMysql,
  siPhp,
  siPython,
  siWhatsapp,
  type SimpleIcon,
} from 'simple-icons';

// simple-icons dropped LinkedIn at the brand's request; this is its public mark.
const siLinkedin: SimpleIcon = {
  title: 'LinkedIn',
  slug: 'linkedin',
  hex: '0A66C2',
  source: 'https://brand.linkedin.com',
  svg: '',
  path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
};

// Only the icons the site uses, so the bundle stays small.
const ICONS = {
  android: siAndroid,
  kotlin: siKotlin,
  compose: siJetpackcompose,
  firebase: siFirebase,
  php: siPhp,
  codeigniter: siCodeigniter,
  mysql: siMysql,
  javascript: siJavascript,
  figma: siFigma,
  python: siPython,
  gmail: siGmail,
  whatsapp: siWhatsapp,
  github: siGithub,
  linkedin: siLinkedin,
} satisfies Record<string, SimpleIcon>;

export type TechKey = keyof typeof ICONS;

/**
 * Brand logo in its own color. `chip` puts it on a small tile so logos of different
 * shapes line up. Name shows as a tooltip.
 */
export default function TechIcon({ name, size = 22, chip = false }: { name: TechKey; size?: number; chip?: boolean }) {
  const icon = ICONS[name];
  // GitHub's brand color is near black; on the dark theme it needs the text color instead
  const color = icon.hex === '181717' ? 'var(--ink)' : `#${icon.hex}`;
  return (
    <span
      role="img"
      aria-label={icon.title}
      title={icon.title}
      className={
        chip
          ? 'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink-3'
          : 'inline-flex transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110'
      }
      style={{ color }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
    </span>
  );
}

// Free-text technology names from the data ("Jetpack Compose", "PHP (MVC)") mapped to a logo.
const NAME_TO_KEY: [RegExp, TechKey][] = [
  [/compose/i, 'compose'],
  [/kotlin/i, 'kotlin'],
  [/firebase/i, 'firebase'],
  [/codeigniter/i, 'codeigniter'],
  [/\bphp\b/i, 'php'],
  [/mysql/i, 'mysql'],
  [/javascript/i, 'javascript'],
  [/figma/i, 'figma'],
  [/python/i, 'python'],
  [/android/i, 'android'],
];

export function techKeyFor(name: string): TechKey | undefined {
  return NAME_TO_KEY.find(([re]) => re.test(name))?.[1];
}

/** A technology name as a chip, with its logo when one is known. */
export function TechChip({ name }: { name: string }) {
  const key = techKeyFor(name);
  return (
    <span className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 text-sm text-ink-2 transition-colors duration-200 hover:border-ink-3 hover:text-ink">
      {key && (
        <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" aria-hidden="true" style={{ color: ICONS[key].hex === '181717' ? 'var(--ink)' : `#${ICONS[key].hex}` }}>
          <path d={ICONS[key].path} />
        </svg>
      )}
      {name}
    </span>
  );
}
