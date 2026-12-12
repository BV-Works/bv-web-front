'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { useAuthStore } from '@/lib/stores/auth.store';

type FormData = {
  email: string;
};

export default function ForgotPasswordPage() {
  const t = useTranslations('Auth.forgotPassword');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  const forgotPassword = useAuthStore((state) => state.forgotPassword);

  const schema = z.object({
    email: z.string().email(t('validation.email')),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setTimeout(() => {
      setCooldown((value) => Math.max(value - 1, 0));
    }, 1000);

    return () => clearTimeout(timer);
  }, [cooldown]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await forgotPassword(data.email);

      if (!result.success) {
        setError(result.error || t('error'));
        return;
      }

      setSuccess(true);
      setCooldown(60);
    } catch {
      setError(t('error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-sm border-none bg-[var(--color-paper-translucent)] backdrop-blur-sm">
      <CardHeader className="px-8 pt-8">
        <CardTitle className="font-display text-5xl font-extrabold tracking-tight">
          {t('title')}
        </CardTitle>

        <CardDescription>{success ? t('success') : t('description')}</CardDescription>
      </CardHeader>

      <CardContent className="px-8 pb-8">
        {success ? (
          <div className="space-y-4">
            <Alert role="status" aria-live="polite">
              <AlertDescription>{t('success')}</AlertDescription>
            </Alert>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={cooldown > 0 || loading}
              onClick={() => {
                setSuccess(false);
                setError(null);
              }}
            >
              {cooldown > 0 ? t('resendCountdown', { seconds: cooldown }) : t('resend')}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {error && (
              <Alert variant="destructive" role="alert">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>

              <Input
                className="bg-transparent border-foreground/20"
                id="email"
                type="email"
                placeholder={t('emailPlaceholder')}
                autoComplete="email"
                required
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                {...register('email')}
              />

              {errors.email && (
                <p id="email-error" className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <Button
              className="w-full font-display font-extrabold tracking-wide"
              type="submit"
              disabled={loading}
            >
              {loading && <Spinner className="mr-2 h-4 w-4" />}
              {t('submit')}
            </Button>
          </form>
        )}

        <div className="mt-6 text-center">
          <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">
            {t('backToLogin')}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
