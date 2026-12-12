import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

import { PublicShell } from '@/components/layout/public-shell';

const SECTION_KEYS = [
  'declaration',
  'compliance',
  'measures',
  'limitations',
  'technologies',
  'contact',
] as const;

export default function AccessibilityPage() {
  const t = useTranslations('Accessibility');

  const measureItems = t.raw('sections.measures.items') as string[];

  return (
    <PublicShell variant="corporate">
      <section aria-labelledby="accessibility-title" className="relative px-12 py-16 max-md:px-6">
        <div className="mx-auto w-full max-w-5xl">
          <div aria-hidden="true" className="mb-8 h-px w-full bg-foreground/20" />

          <header className="mb-16">
            <h1
              id="accessibility-title"
              className="mb-6 mt-0 font-title text-[clamp(3rem,8vw,6rem)] font-extrabold uppercase leading-none text-balance"
            >
              {t('title')}
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
              {t('introduction')}
            </p>
          </header>

          <div className="max-w-3xl space-y-12">
            {SECTION_KEYS.map((sectionKey, index) => {
              const sectionTitle = t(`sections.${sectionKey}.title`);

              const paragraphs = t.raw(`sections.${sectionKey}.paragraphs`) as string[];

              return (
                <section
                  key={sectionKey}
                  aria-labelledby={`accessibility-section-${sectionKey}`}
                  className="space-y-4"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-display text-xs font-bold text-muted-foreground"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <h2
                      id={`accessibility-section-${sectionKey}`}
                      className="m-0 font-display text-sm font-bold uppercase tracking-wider"
                    >
                      {sectionTitle}
                    </h2>
                  </div>

                  <div className="space-y-4 pl-8 text-base leading-relaxed text-muted-foreground [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-foreground">
                    {paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}

                    {sectionKey === 'measures' && (
                      <ul className="space-y-3">
                        {measureItems.map((item, itemIndex) => (
                          <li key={itemIndex} className="pl-1">
                            <span aria-hidden="true">— </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {sectionKey === 'contact' && (
                      <p>
                        {t('sections.contact.linkBefore')}{' '}
                        <Link
                          href="/contact"
                          className="underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          {t('sections.contact.linkText')}
                        </Link>
                        .
                      </p>
                    )}
                  </div>
                </section>
              );
            })}

            <div className="border-t border-foreground/10 pt-6">
              <p className="text-xs leading-relaxed text-muted-foreground">{t('dates.prepared')}</p>

              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t('dates.reviewed')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
