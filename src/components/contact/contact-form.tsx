'use client';

import { useState, type SubmitEvent } from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { contactApi } from '@/lib/api/contact.api';
import type { ContactFormData } from '@/types/forms';

import { TurnstileWidget } from './turnstile-widget';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const CONTACT_REASONS = [
  'music',
  'design',
  'web',
  'audiovisual',
  'collaboration',
  'other',
] as const;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const t = useTranslations('Contact');

  const [status, setStatus] = useState<FormStatus>('idle');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [turnstileError, setTurnstileError] = useState(false);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const isSubmitting = status === 'submitting';

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;
    if (!turnstileToken) {
      setTurnstileError(true);
      return;
    }
    const form = event.currentTarget;
    const formData = new FormData(form);

    const subject = String(formData.get('subject') ?? '');

    const data: ContactFormData = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      ...(subject && { subject }),
      message: String(formData.get('message') ?? '').trim(),
      privacyAcknowledged: formData.get('privacyAcknowledged') === 'true',
      website: String(formData.get('website') ?? ''),
      turnstileToken,
    };

    setStatus('submitting');

    try {
      await contactApi.submit(data);

      form.reset();

      setTurnstileToken(null);
      setTurnstileError(false);
      setTurnstileResetKey((current) => current + 1);

      setStatus('success');
    } catch {
      // A token must never be reused after a submission attempt.
      setTurnstileToken(null);
      setTurnstileError(false);
      setTurnstileResetKey((current) => current + 1);

      setStatus('error');
    }
  };

  return (
    <Card
      className="
        w-full
        border-none
        bg-[var(--color-paper-translucent)]
        backdrop-blur-sm
      "
    >
      <CardHeader className="px-6 pt-7 sm:px-8 sm:pt-8 xl:px-10 xl:pt-10">
        <p className="mb-1 font-display text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
          {t('formEyebrow')}
        </p>

        <h2
          id="contact-form-title"
          className="
            font-display
            text-4xl
            font-extrabold
            tracking-tight
            uppercase
            xl:text-5xl
          "
        >
          {t('formTitle')}
        </h2>

        <CardDescription className="font-display tracking-wide">
          {t('formDescription')}
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pb-7 sm:px-8 sm:pb-8 xl:px-10 xl:pb-10">
        <p className="mb-7 text-xs text-muted-foreground">{t('requiredFields')}</p>

        <form
          autoComplete="off"
          className="space-y-6"
          aria-labelledby="contact-form-title"
          onSubmit={handleSubmit}
          onChange={() => {
            if (status !== 'submitting' && status !== 'idle') {
              setStatus('idle');
            }
          }}
        >
          <fieldset disabled={isSubmitting} className="space-y-6">
            {/* Honeypot: leave empty */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
            >
              <label htmlFor="contact-website">{t('honeypotLabel')}</label>

              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="new-password"
                readOnly
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">{t('fields.name')} *</Label>

                <Input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder={t('fields.namePlaceholder')}
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  className="border-foreground/20 bg-transparent"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email">{t('fields.email')} *</Label>

                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder={t('fields.emailPlaceholder')}
                  autoComplete="email"
                  required
                  maxLength={254}
                  className="border-foreground/20 bg-transparent"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-subject">{t('fields.subject')}</Label>

              <select
                id="contact-subject"
                name="subject"
                defaultValue=""
                className="
                  flex h-10 w-full rounded-md border
                  border-foreground/20 bg-transparent
                  px-3 py-2 text-sm shadow-sm
                  outline-none transition-colors
                  focus-visible:outline-none
                  focus-visible:border-primary
                  focus-visible:ring-2
                  focus-visible:ring-primary/20
                "
              >
                <option value="">{t('fields.subjectPlaceholder')}</option>

                {CONTACT_REASONS.map((reason) => (
                  <option key={reason} value={reason}>
                    {t(`reasons.${reason}`)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">{t('fields.message')} *</Label>

              <Textarea
                id="contact-message"
                name="message"
                placeholder={t('fields.messagePlaceholder')}
                rows={7}
                minLength={10}
                maxLength={5000}
                required
                className="resize-y border-foreground/20 bg-transparent"
              />
            </div>

            {/* Privacy acknowledgement */}
            <div className="flex items-start gap-3 border-t border-foreground/15 pt-6">
              <input
                id="contact-privacy"
                name="privacyAcknowledged"
                type="checkbox"
                required
                value="true"
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-primary"
              />

              <label
                htmlFor="contact-privacy"
                className="cursor-pointer text-xs leading-relaxed text-muted-foreground"
              >
                {t('privacy.beforeLink')}{' '}
                <Link
                  href="/privacy"
                  className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {t('privacy.link')}
                </Link>{' '}
                {t('privacy.afterLink')} *
              </label>
            </div>

            {/* Widget container  */}
            <div className="border-t border-foreground/15 pt-6">
              {siteKey ? (
                <TurnstileWidget
                  siteKey={siteKey}
                  resetKey={turnstileResetKey}
                  onTokenChange={(token) => {
                    setTurnstileToken(token);
                    setTurnstileError(false);
                  }}
                  onError={() => {
                    setTurnstileError(true);
                  }}
                  onExpired={() => {
                    setTurnstileError(true);
                  }}
                />
              ) : (
                <p role="alert" className="text-xs text-destructive">
                  {t('formError')}
                </p>
              )}

              {turnstileError && (
                <p role="alert" className="mt-2 text-xs text-destructive">
                  {t('formError')}
                </p>
              )}
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                disabled={isSubmitting || !turnstileToken || !siteKey}
                className="
                  w-full
                  font-display
                  font-extrabold
                  tracking-wide
                  uppercase
                "
              >
                {isSubmitting ? t('formSending') : t('submit')} ↗
              </Button>

              <div
                className="mt-4 min-h-5 text-center text-xs"
                aria-live="polite"
                aria-atomic="true"
              >
                {status === 'success' && (
                  <p className="text-green-700 dark:text-green-400">{t('formSuccess')}</p>
                )}

                {status === 'error' && (
                  <p role="alert" className="text-destructive">
                    {t('formError')}
                  </p>
                )}
              </div>
            </div>
          </fieldset>
        </form>
      </CardContent>
    </Card>
  );
}
