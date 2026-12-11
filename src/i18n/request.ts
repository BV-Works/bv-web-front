import { getRequestConfig } from 'next-intl/server';

import { routing } from './routing';

import esMessages from '@/messages/es';
import enMessages from '@/messages/en';

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;

  const locale = routing.locales.includes(requestedLocale as (typeof routing.locales)[number])
    ? (requestedLocale as (typeof routing.locales)[number])
    : routing.defaultLocale;

  return {
    locale,
    messages: locale === 'es' ? esMessages : enMessages,
  };
});
