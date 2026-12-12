import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

import { PublicShell } from '@/components/layout/public-shell';

import { ContactForm } from '@/components/contact/contact-form';

export default function ContactPage() {
  const t = useTranslations('Contact');
  const areas = t.raw('areas') as string[];

  return (
    <PublicShell variant="corporate">
      <section
        aria-labelledby="contact-title"
        className="relative flex flex-1 flex-col justify-end px-8 py-16 sm:px-12 xl:px-16 2xl:px-20"
      >
        <div className="w-full max-w-[90rem]">
          {/* Introduction */}
          <header className="mb-16 max-w-6xl xl:mb-20">
            <p className="mb-6 font-display text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              {t('eyebrow')}
            </p>

            <h1
              id="contact-title"
              className="
                mb-6 mt-0
                font-display
                text-[clamp(3.3rem,8vw,7.5rem)]
                font-extrabold
                leading-[0.95]
                text-balance
                max-[1100px]:text-[4.5rem]
                max-[920px]:text-[3.8rem]
                max-[830px]:text-[3.5rem]
                max-[510px]:text-[2.8rem]
              "
            >
              {t('titleLine1')}
              <br />
              {t('titleLine2')}
              <span className="text-primary"> {t('titleAccent')}</span>
            </h1>

            <p className="mt-6 max-w-3xl text-base italic leading-relaxed text-muted-foreground">
              {t('introduction')}
            </p>
          </header>

          {/* Main content */}
          <div
            className="
              grid
              gap-12
              border-t border-foreground/15
              pt-12
              min-[1100px]:grid-cols-[minmax(200px,0.65fr)_minmax(0,1.35fr)]
              min-[1100px]:gap-8
              min-[1100px]:pl-6
              xl:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]
              xl:gap-16
              2xl:gap-24
            "
          >
            {/* Information */}
            <aside className="flex flex-col justify-between gap-12">
              <div className="max-w-md">
                <p className="mb-5 font-display text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {t('introEyebrow')}
                </p>

                <h2 className="mb-5 mt-0 font-display text-2xl font-bold uppercase leading-tight xl:text-3xl">
                  {t('introTitle')}
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t('introDescription')}
                </p>
              </div>

              <div className="space-y-7 border-t border-foreground/15 pt-6">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {t('areasTitle')}
                  </p>

                  <ul className="space-y-1 text-sm leading-relaxed">
                    {areas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {t('faqTitle')}
                  </p>

                  <Link
                    href="/faq"
                    className="text-sm underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {t('faqLink')} ↗
                  </Link>
                </div>
              </div>
            </aside>

            {/* Contact form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
