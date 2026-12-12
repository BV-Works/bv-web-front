'use client';

import { useEffect, useState } from 'react';
import { useRouter, Link } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';

import { useAuthStore } from '@/lib/stores/auth.store';

type FormData = {
  password: string;
  confirmPassword: string;
};

export default function ResetPasswordForm() {
  const t = useTranslations('Auth.resetPassword');

  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetPassword = useAuthStore((state) => state.resetPassword);

  const schema = z
    .object({
      password: z.string().min(6, t('validation.password')),
      confirmPassword: z.string().min(1, t('validation.confirmPassword')),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('validation.passwordMismatch'),
      path: ['confirmPassword'],
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (!isSuccess) return;

    const timer = setTimeout(() => {
      router.replace('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [isSuccess, router]);

  const onSubmit = async (data: FormData) => {
    if (!token || isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await resetPassword(token, data.password);

      if (!result.success) {
        setError(result.error || t('error'));
        return;
      }

      setIsSuccess(true);
    } catch {
      setError(t('error'));
    } finally {
      setIsLoading(false);
    }
  };

  if (!token) {
    return (
      <Card className="w-full max-w-sm border-none bg-[var(--color-paper-translucent)] backdrop-blur-sm">
        <CardHeader className="px-8 pt-8">
          <CardTitle className="font-display text-5xl font-extrabold tracking-tight">
            {t('title')}
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          <Alert variant="destructive" role="alert">
            <AlertDescription>{t('invalidToken')}</AlertDescription>
          </Alert>

          <div className="mt-6 text-center">
            <Link
              href="/forgot-password"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t('backToLogin')}
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-sm border-none bg-[var(--color-paper-translucent)] backdrop-blur-sm">
      <CardHeader className="px-8 pt-8">
        <CardTitle className="font-display text-5xl font-extrabold tracking-tight">
          {t('title')}
        </CardTitle>

        <CardDescription className="font-display tracking-wide">
          {isSuccess ? t('successDescription') : t('description')}
        </CardDescription>
      </CardHeader>

      <CardContent className="px-8 pb-8">
        {isSuccess ? (
          <Alert role="status" aria-live="polite">
            <AlertDescription>{t('success')}</AlertDescription>
          </Alert>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {error && (
              <Alert variant="destructive" role="alert">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="password">{t('password')}</Label>

              <Input
                className="bg-transparent border-foreground/20"
                id="password"
                type="password"
                autoComplete="new-password"
                required
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
                {...register('password')}
              />

              {errors.password && (
                <p id="password-error" className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">{t('confirmPassword')}</Label>

              <Input
                className="bg-transparent border-foreground/20"
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                aria-invalid={!!errors.confirmPassword}
                aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
                {...register('confirmPassword')}
              />

              {errors.confirmPassword && (
                <p id="confirm-password-error" className="text-sm text-destructive">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full font-display font-extrabold tracking-wide"
            >
              {isLoading && <Spinner className="mr-2 h-4 w-4" />}
              {t('submit')}
            </Button>
          </form>
        )}

        <div className="mt-6 text-center">
          <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">
            {t('requestNewLink')}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
