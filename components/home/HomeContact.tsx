import { profile } from '@/data/profile';
import { isPlaceholder } from '@/lib/utils';
import ButtonLink from '@/components/ui/Button';
import TechIcon, { type TechKey } from '@/components/ui/TechIcon';
import Reveal from '@/components/motion/Reveal';
import { ContactValue, getContactItems } from '@/components/ui/ContactLinks';
import HomeSection from './HomeSection';
import SectionHead from './SectionHead';

const ICON_FOR: Record<string, TechKey> = {
  Email: 'gmail',
  WhatsApp: 'whatsapp',
  LinkedIn: 'linkedin',
  GitHub: 'github',
};

export default function HomeContact() {
  const items = getContactItems();
  const emailReady = !isPlaceholder(profile.email);

  return (
    <HomeSection id="contact" className="border-t border-line/60">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <SectionHead id="contact" index="04" label="Contact" title="Hiring for Android? Let's talk." />
          {profile.available && (
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-lg text-ink-2">
                Open to Android roles and project work. Email is the fastest way to reach me.
              </p>
            </Reveal>
          )}
          {emailReady && (
            <Reveal delay={0.3} className="mt-8">
              <ButtonLink href={`mailto:${profile.email}`}>Email {profile.firstName}</ButtonLink>
            </Reveal>
          )}
        </div>

        <ul className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 self-end md:col-span-6">
          {items.map((item, i) => (
            <li key={item.label}>
              <Reveal delay={0.1 + i * 0.07}>
                {/* The whole tile is the hit area; ContactValue keeps the placeholder fallback */}
                <div className="group relative flex items-center gap-4 rounded-2xl border border-line bg-surface/60 p-4 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface">
                  {ICON_FOR[item.label] && <TechIcon name={ICON_FOR[item.label]} size={20} chip />}
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs text-ink-3">{item.label}</p>
                    <ContactValue
                      item={item}
                      className="block truncate text-ink no-underline after:absolute after:inset-0 hover:text-ink"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-ink-3 transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-accent"
                  >
                    →
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </HomeSection>
  );
}
