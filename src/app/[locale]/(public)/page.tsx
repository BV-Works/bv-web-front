import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import { PublicShell } from '@/components/layout/public-shell';

export default function HomePage() {
  const t = useTranslations('Home.hero');

  return (
    <PublicShell variant="home">
      <section className="relative px-12 py-16 max-md:px-6">
        <div className="flex flex-col">
          <h1
            className="mb-4 mt-0 w-[68%] font-title text-[clamp(4.5rem,11vw,8rem)] font-extrabold leading-none font-display
          uppercase max-[830px]:w-full max-[1100px]:text-[5rem] max-[830px]:text-[4.3rem] max-[510px]:text-[3.5rem] max-[400px]:!text-[2.5rem] text-balance"
          >
            Bajo Vigilancia <span>Music &amp; Design</span>
          </h1>

          <p className="max-w-full text-justify text-base italic">
            {t('subtitle')}
          </p>

          <p className="max-w-full text-justify text-base font-bold italic">
            {t('description')}
          </p>

          <p className="mt-6 text-base">
            {t('cta')}{' '}
            <Link
              href="/contact"
              className="underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {t('ctaLink')}
            </Link>
          </p>
        </div>
      </section>
    </PublicShell>
  );
}
