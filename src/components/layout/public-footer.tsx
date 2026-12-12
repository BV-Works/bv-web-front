import { cn } from '@/lib/utils/utils';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

const FOOTER_LINKS = [
  { href: '/contact', key: 'contact' },
  { href: '/faq', key: 'faq' },
  { href: '/legal', key: 'legalNotice' },
  { href: '/privacy', key: 'privacy' },
  { href: '/cookies', key: 'cookies' },
  { href: '/accessibility', key: 'accessibility' },
] as const;

export function PublicFooter({ variant = 'corporate' }: { variant?: 'home' | 'corporate' }) {
  const t = useTranslations('Footer');
  const isHome = variant === 'home';

  return (
    <footer className={cn('relative text-center text-base', isHome ? 'bg-transparent' : 'bv-bg')}>
      <div className="flex flex-col items-center gap-2.5">
        <p className="mb-0 mt-4 font-display text-xl font-bold">
          <Link href="/" aria-label={t('brand')}>
            {t('brand')} &copy;
          </Link>
        </p>

        <nav aria-label={t('navigation')}>
          <ul className="mx-4 mb-3 mt-2 flex list-none flex-wrap justify-center gap-2.5 p-0">
            {FOOTER_LINKS.map(({ href, key }) => (
              <li key={key}>
                <Link
                  href={href}
                  className="text-sm no-underline hover:text-foreground hover:underline"
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="static mb-4 md:absolute md:bottom-4 md:right-4 md:mb-0">
        <a
          href="https://soundbetter.com/profiles/704126-bajovigilancia-music"
          rel="noopener noreferrer"
          target="_blank"
          title={t('soundBetterTitle')}
          className="inline-block"
        >
          {/* External SoundBetter badge */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={t('soundBetterAlt')}
            src="https://d2p6ecj15pyavq.cloudfront.net/assets/SoundBetterBadge-c84cb3e75c4267f5bee41f7f617a81d9.svg"
            className="mx-auto w-16"
            loading="lazy"
            decoding="async"
          />
        </a>
      </div>
    </footer>
  );
}
