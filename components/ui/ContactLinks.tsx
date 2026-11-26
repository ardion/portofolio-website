import { profile } from '@/data/profile';
import { isPlaceholder } from '@/lib/utils';

type Item = { label: string; value: string; href: string; display: string; external: boolean };

export function getContactItems(): Item[] {
  return [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      display: profile.email,
      external: false,
    },
    {
      // Indonesian mobile number; WhatsApp needs the 62 country code instead of the leading 0
      label: 'WhatsApp',
      value: profile.phone,
      href: `https://wa.me/${profile.phone.replace(/^0/, '62')}`,
      display: profile.phone,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: profile.linkedin,
      href: profile.linkedin,
      display: profile.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
      external: true,
    },
    {
      label: 'GitHub',
      value: profile.github,
      href: profile.github,
      display: profile.github.replace(/^https?:\/\/(www\.)?/, ''),
      external: true,
    },
  ];
}

/**
 * A contact value as a link, or, while data/profile.ts still holds a `[placeholder]`,
 * as plain text labelled as a placeholder so nothing links to a dead address.
 */
export function ContactValue({ item, className = '' }: { item: Item; className?: string }) {
  if (isPlaceholder(item.value)) {
    return (
      <span className={`text-ink-3 ${className}`}>
        <span className="font-mono text-sm">{item.display}</span>{' '}
        <span className="text-sm">(placeholder, set in data/profile.ts)</span>
      </span>
    );
  }
  return (
    <a
      href={item.href}
      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`link-ink ${className}`}
    >
      {item.display}
      {item.external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
