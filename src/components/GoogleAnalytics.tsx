'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { GA_MEASUREMENT_ID } from '@/lib/siteConfig';

const OPT_OUT_KEY = 'crafohab_no_ga';

function syncOptOutFromQuery(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const flag = params.get('no_ga');
    if (flag === '1' || flag === 'true') {
      window.localStorage.setItem(OPT_OUT_KEY, '1');
      return true;
    }
    if (flag === '0' || flag === 'false') {
      window.localStorage.removeItem(OPT_OUT_KEY);
      return false;
    }
    return window.localStorage.getItem(OPT_OUT_KEY) === '1';
  } catch {
    return false;
  }
}

function isAllowedAnalyticsHost(): boolean {
  if (typeof window === 'undefined') return false;
  if (process.env.NODE_ENV !== 'production') return false;
  const host = window.location.hostname.toLowerCase();
  if (host !== 'www.crafohab.com.ua' && host !== 'crafohab.com.ua') return false;
  return !syncOptOutFromQuery();
}

function RoutePageViewTracker() {
  const pathname = usePathname();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (isAllowedAnalyticsHost() && typeof window.gtag === 'function' && pathname) {
      window.gtag('config', GA_MEASUREMENT_ID, {
        page_path: pathname,
      });
    }
  }, [pathname]);

  return null;
}

export default function GoogleAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (GA_MEASUREMENT_ID && isAllowedAnalyticsHost()) {
      setEnabled(true);
    }
  }, []);

  if (!GA_MEASUREMENT_ID || !enabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: true });
        `}
      </Script>
      <Suspense fallback={null}>
        <RoutePageViewTracker />
      </Suspense>
    </>
  );
}
