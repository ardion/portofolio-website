import {
  siAndroid,
  siCodeigniter,
  siFigma,
  siFirebase,
  siJavascript,
  siJetpackcompose,
  siKotlin,
  siMysql,
  siPhp,
  siPython,
  type SimpleIcon,
} from 'simple-icons';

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
} satisfies Record<string, SimpleIcon>;

export type TechKey = keyof typeof ICONS;

/** Brand logo in its own color; lifts slightly on hover. Name shows as a tooltip. */
export default function TechIcon({ name, size = 22 }: { name: TechKey; size?: number }) {
  const icon = ICONS[name];
  return (
    <span
      role="img"
      aria-label={icon.title}
      title={icon.title}
      className="inline-flex transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110"
      style={{ color: `#${icon.hex}` }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
    </span>
  );
}
