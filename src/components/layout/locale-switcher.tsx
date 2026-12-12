'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('Navigation');

  const switchLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;

    const currentQuery = window.location.search;
    const currentHash = window.location.hash;

    router.replace(`${pathname}${currentQuery}${currentHash}`, {
      locale: nextLocale,
    });
  };

  return (
    <div
      role="group"
      aria-label={t('languageSelector')}
      className="flex items-center justify-end gap-2 text-sm font-bold"
    >
      <button
        type="button"
        onClick={() => switchLocale('es')}
        aria-pressed={locale === 'es'}
        className={
          locale === 'es'
            ? 'text-primary'
            : 'text-foreground/60 transition-colors hover:text-primary'
        }
      >
        ES
      </button>

      <span aria-hidden="true" className="text-foreground/40">
        /
      </span>

      <button
        type="button"
        onClick={() => switchLocale('en')}
        aria-pressed={locale === 'en'}
        className={
          locale === 'en'
            ? 'text-primary'
            : 'text-foreground/60 transition-colors hover:text-primary'
        }
      >
        EN
      </button>
    </div>
  );
}
