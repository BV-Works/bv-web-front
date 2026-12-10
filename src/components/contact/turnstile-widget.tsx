'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Script from 'next/script';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string,
        options: {
          sitekey: string;
          action?: string;
          theme?: 'light' | 'dark' | 'auto';
          size?: 'normal' | 'flexible' | 'compact';
          callback?: (token: string) => void;
          'error-callback'?: (errorCode: string) => boolean;
          'expired-callback'?: () => void;
          'timeout-callback'?: () => void;
        }
      ) => string;
      remove: (widgetId: string) => void;
    };
  }
}

interface TurnstileWidgetProps {
  siteKey: string;
  resetKey: number;
  onTokenChange: (token: string | null) => void;
  onError: () => void;
  onExpired: () => void;
}

export function TurnstileWidget({
  siteKey,
  resetKey,
  onTokenChange,
  onError,
  onExpired,
}: TurnstileWidgetProps) {
  const containerId = `turnstile-${useId().replace(/:/g, '')}`;

  const widgetIdRef = useRef<string | null>(null);

  const callbacksRef = useRef({
    onTokenChange,
    onError,
    onExpired,
  });

  const [scriptReady, setScriptReady] = useState(false);

  useEffect(() => {
    callbacksRef.current = {
      onTokenChange,
      onError,
      onExpired,
    };
  }, [onTokenChange, onError, onExpired]);

  useEffect(() => {
    if (!scriptReady || !window.turnstile || !siteKey) return;

    const widgetId = window.turnstile.render(`#${containerId}`, {
      sitekey: siteKey,
      action: 'contact',
      theme: 'auto',
      size: 'flexible',

      callback: (token) => {
        callbacksRef.current.onTokenChange(token);
      },

      'error-callback': () => {
        callbacksRef.current.onTokenChange(null);
        callbacksRef.current.onError();

        return true;
      },

      'expired-callback': () => {
        callbacksRef.current.onTokenChange(null);
        callbacksRef.current.onExpired();
      },

      'timeout-callback': () => {
        callbacksRef.current.onTokenChange(null);
        callbacksRef.current.onExpired();
      },
    });

    widgetIdRef.current = widgetId;

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [scriptReady, siteKey, resetKey, containerId]);

  return (
    <div className="space-y-2">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => {
          callbacksRef.current.onTokenChange(null);
          callbacksRef.current.onError();
        }}
      />

      <div id={containerId} />
    </div>
  );
}
