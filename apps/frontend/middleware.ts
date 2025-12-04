import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Geo-routing, currency detection, A/B testing middleware
export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Get country from Cloudflare headers or IP geolocation
  const country = request.headers.get('cf-ipcountry') || 'US';
  const currency = getCurrencyForCountry(country);
  const language = getLanguageForCountry(country);

  // Set headers for geo-location
  response.headers.set('x-country', country);
  response.headers.set('x-currency', currency);
  response.headers.set('x-language', language);

  // Set cookies for client-side access
  response.cookies.set('country', country, { path: '/', maxAge: 60 * 60 * 24 * 365 });
  response.cookies.set('currency', currency, { path: '/', maxAge: 60 * 60 * 24 * 365 });
  response.cookies.set('language', language, { path: '/', maxAge: 60 * 60 * 24 * 365 });

  // TODO: A/B testing logic
  // TODO: Feature flag checks

  return response;
}

function getCurrencyForCountry(country: string): string {
  const currencyMap: Record<string, string> = {
    US: 'USD',
    GB: 'GBP',
    EU: 'EUR',
    CA: 'CAD',
    AU: 'AUD',
    JP: 'JPY',
    CN: 'CNY',
    // Add more mappings
  };
  return currencyMap[country] || 'USD';
}

function getLanguageForCountry(country: string): string {
  const languageMap: Record<string, string> = {
    US: 'en',
    GB: 'en',
    FR: 'fr',
    DE: 'de',
    ES: 'es',
    IT: 'it',
    JP: 'ja',
    CN: 'zh',
    KR: 'ko',
    // Add more mappings
  };
  return languageMap[country] || 'en';
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

