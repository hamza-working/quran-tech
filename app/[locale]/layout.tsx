import type { Metadata } from 'next';
import { Cairo, Amiri, Cormorant_Garamond } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import '../globals.css';
import Footer from '@/components/shared/Footer';
import ScrollProgress from '@/components/motion/ScrollProgress';
import CardSpotlight from '@/components/motion/CardSpotlight';
import ScrollReveal from '@/components/motion/ScrollReveal';
import JsonLd from '@/components/seo/JsonLd';
import { BASE_URL, localizedAlternates, normalizeLocale } from '@/lib/seo';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
});

// Elegant naskh for Quranic / Prophetic text and Arabic headings
const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
});

// Refined serif for Latin (English / French) headings
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);

  const titles = {
    ar: 'القرآن والتكنولوجيا — تعلم القرآن والبرمجة للأطفال',
    fr: 'Coran & Technologie — Apprendre le Coran et la programmation pour enfants',
    en: 'Quran & Technology — Learn Quran and Programming for Kids',
  };

  const descriptions = {
    ar: 'منصة تعليمية متكاملة تجمع بين حفظ القرآن الكريم وتعلم البرمجة والروبوتيكس والذكاء الاصطناعي للأطفال من 6 إلى 12 سنة في المغرب',
    fr: 'Plateforme éducative complète combinant la mémorisation du Coran et l\'apprentissage de la programmation, de la robotique et de l\'IA pour les enfants de 6 à 12 ans au Maroc',
    en: 'A comprehensive educational platform combining Quran memorization and learning programming, robotics and AI for children aged 6 to 12 in Morocco',
  };

  const keywords = {
    ar: 'القرآن, تكنولوجيا, أطفال, المغرب, برمجة, روبوتيكس, ذكاء اصطناعي, حفظ القرآن, تجويد, Scratch',
    fr: 'Coran, technologie, enfants, Maroc, programmation, robotique, IA, mémorisation, tajwid, Scratch',
    en: 'Quran, technology, children, Morocco, programming, robotics, AI, memorization, tajweed, Scratch',
  };

  const ogLocale = { ar: 'ar_MA', fr: 'fr_MA', en: 'en_US' }[locale];

  return {
    metadataBase: new URL(BASE_URL),
    title: titles[locale],
    description: descriptions[locale],
    keywords: keywords[locale],
    authors: [{ name: 'عليوي حمزة' }],
    creator: 'عليوي حمزة',
    publisher: 'القرآن والتكنولوجيا',
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: {
      type: 'website',
      locale: ogLocale,
      url: `${BASE_URL}/${locale}`,
      siteName: 'القرآن والتكنولوجيا',
      title: titles[locale],
      description: descriptions[locale],
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'القرآن والتكنولوجيا' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: titles[locale],
      description: descriptions[locale],
    },
    // Home-page canonical/hreflang; each route layout overrides this with its own path.
    alternates: localizedAlternates(locale),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = normalizeLocale((await params).locale);
  const messages = await getMessages();
  const descriptionsForSchema = {
    ar: 'منصة تعليمية في المغرب تجمع بين حفظ القرآن الكريم وتعلم البرمجة والروبوتيكس والذكاء الاصطناعي للأطفال من 6 إلى 12 سنة.',
    fr: 'Plateforme éducative au Maroc combinant mémorisation du Coran, programmation, robotique et IA pour les enfants de 6 à 12 ans.',
    en: 'Educational platform in Morocco combining Quran memorization with programming, robotics and AI for children aged 6 to 12.',
  };
  const isRTL = locale === 'ar';

  return (
    <html lang={locale} dir={isRTL ? 'rtl' : 'ltr'} data-motion="calm" className={`${cairo.variable} ${amiri.variable} ${cormorant.variable}`}>
      <head>
        <meta name="google-site-verification" content="38pkk5hCr98IRpZMrmID4wRVjjmU0yD2m7B5nKpUIGw" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b5d4b" />
      </head>
      <body className="font-cairo" suppressHydrationWarning>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'EducationalOrganization',
                '@id': `${BASE_URL}/#organization`,
                name: 'القرآن والتكنولوجيا',
                alternateName: ['Quran & Technology', 'Coran & Technologie'],
                url: BASE_URL,
                description: descriptionsForSchema[locale],
                areaServed: { '@type': 'Country', name: 'Morocco' },
                founder: { '@type': 'Person', name: 'عليوي حمزة' },
                audience: { '@type': 'EducationalAudience', educationalRole: 'student', suggestedMinAge: 6, suggestedMaxAge: 12 },
                knowsLanguage: ['ar', 'fr', 'en'],
              },
              {
                '@type': 'WebSite',
                '@id': `${BASE_URL}/#website`,
                url: BASE_URL,
                name: 'القرآن والتكنولوجيا',
                inLanguage: ['ar', 'fr', 'en'],
                publisher: { '@id': `${BASE_URL}/#organization` },
              },
            ],
          }}
        />
        <NextIntlClientProvider messages={messages}>
          <ScrollProgress />
          <CardSpotlight />
          <ScrollReveal />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}