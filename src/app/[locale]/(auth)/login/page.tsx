'use client';

import { useState } from 'react';
import { useRouter, Link } from '@/i18n/navigation';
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

import { useAuthStore, getRedirectPath } from '@/lib/stores/auth.store';

type FormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const t = useTranslations('Auth.login');
  const router = useRouter();

  const { login, isLoading } = useAuthStore();

  const [error, setError] = useState<string | null>(null);

  const schema = z.object({
    email: z.string().email(t('validation.email')),
    password: z.string().min(1, t('validation.password')),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setError(null);

    const result = await login(data.email, data.password);

    if (!result.success) {
      setError(result.error || t('error'));
      return;
    }

    const user = useAuthStore.getState().user;

    if (user) {
      router.push(getRedirectPath(user.role));
    }
  };

  return (
    <Card
      className="
        w-full
        max-w-sm
        border-none
        bg-[var(--color-paper-translucent)]
        backdrop-blur-sm
      "
    >
      <CardHeader className="px-8 pt-8">
        <CardTitle
          className="
            font-display
            text-5xl
            font-extrabold
            tracking-tight
          "
        >
          {t('title')}
        </CardTitle>

        <CardDescription className="font-display tracking-wide">{t('description')}</CardDescription>
      </CardHeader>

      <CardContent className="px-8 pb-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && (
            <Alert variant="destructive" role="alert">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">{t('email')}</Label>

            <Input
              className="
                bg-transparent
                border-foreground/20
              "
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

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">{t('password')}</Label>

              <Link
                href="/forgot-password"
                className="
                  text-sm
                  text-muted-foreground
                  hover:text-foreground
                "
              >
                {t('forgotPassword')}
              </Link>
            </div>

            <Input
              className="
                bg-transparent
                border-foreground/20
              "
              id="password"
              type="password"
              autoComplete="current-password"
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

          <Button
            className="
              w-full
              font-display
              font-extrabold
              tracking-wide
            "
            type="submit"
            disabled={isLoading}
          >
            {isLoading && <Spinner className="mr-2 h-4 w-4" />}
            {t('submit')}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="
              text-sm
              text-muted-foreground
              hover:text-foreground
            "
          >
            {t('backHome')}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
