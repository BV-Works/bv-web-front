import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

import { PublicShell } from '@/components/layout/public-shell';

export default function FaqPage() {
  const t = useTranslations('Faq');

  return (
    <PublicShell variant="corporate">
      <section
        aria-labelledby="faq-title"
        className="relative flex flex-1 flex-col px-12 py-16 max-md:px-6"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col">
          <div aria-hidden="true" className="mb-8 h-px w-full bg-foreground/20" />

          <header className="mb-16">
            <p className="mb-5 font-display text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              {t('eyebrow')}
            </p>

            <h1
              id="faq-title"
              className="mb-6 mt-0 max-w-4xl font-title text-[clamp(3.5rem,9vw,7rem)] font-extrabold uppercase leading-[0.9] text-balance"
            >
              {t('title')}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t('introduction')}
            </p>
          </header>

          <div className="my-auto grid gap-8 border-y border-foreground/15 py-10 md:grid-cols-[1fr_auto] md:items-center md:gap-16 md:py-14">
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-3">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {t('status')}
                </span>
              </div>

              <h2 className="mb-4 mt-0 font-display text-2xl font-bold uppercase leading-tight md:text-3xl">
                {t('comingSoon')}
              </h2>

              <p className="mb-0 max-w-xl text-base leading-relaxed text-muted-foreground">
                {t('description')}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="hidden select-none font-title text-[clamp(6rem,15vw,12rem)] font-extrabold leading-none text-foreground/[0.06] md:block"
            >
              ?
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="m-0 text-sm text-muted-foreground">{t('contactPrompt')}</p>

            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-3 font-display text-sm font-bold uppercase underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {t('contactLink')}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
