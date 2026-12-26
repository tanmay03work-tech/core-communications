'use client';

import {useCallback, useEffect, useRef} from 'react';

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  execute: (widgetId: string) => void;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
// Long enough for a visitor who is asked to tick the box.
const TIMEOUT_MS = 60_000;
const FAILED_MESSAGE = 'Spam protection could not be verified. Please try again.';

let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile() {
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error(FAILED_MESSAGE)));
    script.onerror = () => {
      script.remove();
      scriptPromise = null;
      reject(new Error('Spam protection could not be loaded. Please check your connection and try again.'));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

/**
 * Cloudflare Turnstile for a form. Render an empty element with `containerRef` where the check may
 * appear, call `prepare` when the visitor starts on the form, and `getToken` when it is submitted.
 */
export function useTurnstile() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const pendingRef = useRef<{resolve: (token: string) => void; reject: (error: Error) => void} | null>(null);

  const mountWidget = useCallback(async () => {
    const turnstile = await loadTurnstile();

    if (!widgetIdRef.current && containerRef.current) {
      const fail = () => {
        pendingRef.current?.reject(new Error(FAILED_MESSAGE));
        return true;
      };

      widgetIdRef.current = turnstile.render(containerRef.current, {
        sitekey: SITE_KEY,
        size: 'flexible',
        execution: 'execute',
        appearance: 'interaction-only',
        callback: (token: string) => pendingRef.current?.resolve(token),
        'error-callback': fail,
        'timeout-callback': fail,
      });
    }

    return turnstile;
  }, []);

  const prepare = useCallback(() => {
    // A failure here is reported when the form is submitted.
    if (SITE_KEY) mountWidget().catch(() => undefined);
  }, [mountWidget]);

  const getToken = useCallback(async () => {
    if (!SITE_KEY) return '';

    const turnstile = await mountWidget();
    const widgetId = widgetIdRef.current;
    if (!widgetId) throw new Error(FAILED_MESSAGE);

    let timeout = 0;
    try {
      return await new Promise<string>((resolve, reject) => {
        pendingRef.current = {resolve, reject};
        timeout = window.setTimeout(() => reject(new Error(FAILED_MESSAGE)), TIMEOUT_MS);
        turnstile.reset(widgetId);
        turnstile.execute(widgetId);
      });
    } finally {
      window.clearTimeout(timeout);
      pendingRef.current = null;
    }
  }, [mountWidget]);

  useEffect(
    () => () => {
      if (widgetIdRef.current) window.turnstile?.remove(widgetIdRef.current);
      widgetIdRef.current = null;
    },
    [],
  );

  return {containerRef, prepare, getToken};
}
