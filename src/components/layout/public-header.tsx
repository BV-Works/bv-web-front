'use client';

import { useEffect, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { LocaleSwitcher } from './locale-switcher';
import { cn } from '@/lib/utils/utils';
import { DecorativeCorners } from './decorative-corners';
import { useTranslations } from 'next-intl';

const NAV_LINKS = [
  { key: 'home', href: '/' },
  // { key: 'services', href: '/services' },
  { key: 'team', href: '/team' },
  { key: 'artists', href: '/artists' },
  // { key: 'contact', href: '/contact' },
  // { key: 'faq', href: '/faq' },
];

const SERVICE_LINKS = [
  { key: 'mix', href: '/services#mix' },
  { key: 'mastering', href: '/services#master' },
  { key: 'studio', href: '/services#studio' },
  { key: 'design', href: '/services#design' },
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('Navigation');

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 flex min-h-[35vh] flex-none basis-auto items-start justify-end py-6 pl-16 max-md:fixed max-md:right-0 max-md:min-h-0 md:basis-[260px]">
      <DecorativeCorners
        positions={['top-left', 'top-right', 'bottom-left', 'bottom-right']}
        className="max-md:hidden"
      />

      {/* MOBILE TOGGLE */}
      <button
        type="button"
        aria-label={t('openMenu')}
        aria-expanded={open}
        aria-controls="public-navigation"
        onClick={() => setOpen(true)}
        className={cn(
          'cursor-pointer border-none bg-transparent px-4 text-3xl text-foreground md:hidden',
          open && 'hidden'
        )}
      >
        <span aria-hidden="true">☰</span>
      </button>

      <button
        type="button"
        aria-label={t('closeMenu')}
        aria-expanded={open}
        aria-controls="public-navigation"
        onClick={() => setOpen(false)}
        className={cn(
          'absolute right-4 top-6 z-30 cursor-pointer border-none bg-transparent text-3xl text-foreground md:hidden',
          open ? 'block' : 'hidden'
        )}
      >
        <span aria-hidden="true">✕</span>
      </button>

      {/* MOBILE OVERLAY */}

      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          'fixed right-0 top-0 z-20 h-[600px] w-[311px] rounded-lg bg-[var(--color-paper-translucent)] backdrop-blur-md md:hidden',
          open ? 'block' : 'hidden'
        )}
      />

      {/* NAV */}
      <nav
        id="public-navigation"
        aria-label={t('mainNavigation')}
        className={cn(
          'z-30 md:block',
          'max-md:absolute max-md:right-3 max-md:top-12 max-md:w-[200px]',
          open ? 'max-md:block' : 'max-md:hidden'
        )}
      >
        <ul className="m-0 pr-4 flex list-none flex-col gap-2 p-0">
          {NAV_LINKS.map((item) => (
            <li key={item.href} className="mt-6 pr-2 group text-right">
              <Link
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={cn(
                  'block font-display text-3xl font-extrabold leading-none transition-colors hover:text-primary',
                  pathname === item.href && 'text-primary'
                )}
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </Link>

              {/* SUBMENU SOLO SERVICES */}
              {item.href === '/services' && (
                <ul
                  className={cn(
                    // base hidden desktop
                    'hidden flex-col text-right transition-all duration-300 ease-out',
                    // desktop hover behavior
                    'md:group-hover:flex md:group-hover:max-h-[500px]',
                    // mobile: siempre visible dentro del panel abierto
                    'max-md:flex'
                  )}
                >
                  {SERVICE_LINKS.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="block pt-6 font-display font-extrabold text-xl text-foreground/70 hover:text-primary"
                        onClick={() => setOpen(false)}
                      >
                        {t(`submenu.${s.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}

          <li className="mt-6 mb-4 pr-2 text-right">
            <Link
              href="/login"
              aria-current={pathname === '/login' ? 'page' : undefined}
              className="block font-display text-3xl font-extrabold leading-none transition-colors hover:text-primary"
              onClick={() => setOpen(false)}
            >
              {t('login')}
            </Link>
          </li>
        </ul>
        <div className="mb-6 pr-4">
          <LocaleSwitcher />
        </div>
      </nav>
    </header>
  );
}
