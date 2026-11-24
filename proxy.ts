import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['ar', 'fr', 'en'],
  defaultLocale: 'ar',
  // Arabic is the default for everyone: do not pick the language from the browser's Accept-Language header or a previous cookie.
  localeDetection: false
});

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};