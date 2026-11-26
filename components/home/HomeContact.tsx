import { profile } from '@/data/profile';
import { isPlaceholder } from '@/lib/utils';
import ButtonLink from '@/components/ui/Button';
import Reveal from '@/components/motion/Reveal';
import WordReveal from '@/components/motion/WordReveal';
import { ContactValue, getContactItems } from '@/components/ui/ContactLinks';
import HomeSection from './HomeSection';

export default function HomeContact() {
  const items = getContactItems();
  const emailReady = !isPlaceholder(profile.email);

  return (
    <HomeSection id="contact" className="border-t border-line">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal>
            <p className="font-mono text-xs text-ink-3">Contact</p>
          </Reveal>
          <WordReveal
            id="contact-title"
            text="Hiring for Android? Let's talk."
            className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-balance sm:text-7xl"
          />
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

        <Reveal delay={0.2} className="md:col-span-5 md:pt-6">
          <dl className="border-b border-line">
            {items.map((item) => (
              <div key={item.label} className="grid grid-cols-[6rem_1fr] items-baseline gap-3 border-t border-line py-4">
                <dt className="font-mono text-xs text-ink-3">{item.label}</dt>
                <dd className="min-w-0 break-words">
                  <ContactValue item={item} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </HomeSection>
  );
}
