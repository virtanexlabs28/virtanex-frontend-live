import { NextResponse, type NextRequest } from 'next/server';
import {
  COUNTRY_HEADERS,
  LOCALE_COOKIE,
  defaultLocale,
  isLocale,
  localeForCountry,
  localeFromAcceptLanguage,
  splitLocale,
  type Locale,
} from '@/lib/i18n';

/**
 * Picks a language for visitors who open a URL without one (e.g. "/").
 *
 * Order of precedence:
 *  1. The language the visitor chose with the switcher (cookie).
 *  2. Their country, from the host's geo header: Finland -> Finnish, Germany -> German, ...
 *     Only European countries we have a translation for get a local language; everyone else gets English.
 *  3. Only when the host supplies no country header at all (local dev, plain servers):
 *     the browser's Accept-Language, so the feature still works there.
 *  4. English.
 *
 * Links that already carry /en are also redirected for first-time visitors from a translated
 * country (see geoLocaleForEnglishLink); links in any other language are always respected.
 */
function detectLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  for (const header of COUNTRY_HEADERS) {
    const country = request.headers.get(header);
    if (country) return localeForCountry(country);
  }

  return localeFromAcceptLanguage(request.headers.get('accept-language')) ?? defaultLocale;
}

/** Link-preview and search crawlers get the page they asked for, never a country redirect. */
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|linkedin|whatsapp|telegram|preview|embed/i;

/**
 * A first-time visitor who opens an English link (/en/...) from a country we have a translation
 * for is sent to that language. Only the host's country header is used, never Accept-Language, and
 * never for someone who already picked a language with the switcher.
 */
function geoLocaleForEnglishLink(request: NextRequest): Locale | null {
  if (isLocale(request.cookies.get(LOCALE_COOKIE)?.value)) return null;
  if (BOT.test(request.headers.get('user-agent') ?? '')) return null;
  for (const header of COUNTRY_HEADERS) {
    const country = request.headers.get(header);
    if (country) {
      const locale = localeForCountry(country);
      return locale === defaultLocale ? null : locale;
    }
  }
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { locale: current, path } = splitLocale(pathname);

  let target: string;
  if (current === defaultLocale) {
    const geo = geoLocaleForEnglishLink(request);
    if (!geo) return NextResponse.next();
    target = `/${geo}${path === '/' ? '' : path}`;
  } else if (current) {
    return NextResponse.next();
  } else {
    target = `/${detectLocale(request)}${pathname === '/' ? '' : pathname}`;
  }

  const url = request.nextUrl.clone();
  url.pathname = target;

  const response = NextResponse.redirect(url, 307);
  // The target depends on who is asking, so shared caches must not reuse this redirect.
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Vary', 'Cookie, Accept-Language');
  return response;
}

export const config = {
  // Skip API routes, Next internals and any file with an extension (icon.svg, images, ...).
  matcher: ['/((?!api|_next|.*[.].*).*)'],
};
