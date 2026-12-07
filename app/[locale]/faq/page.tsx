import Navbar from '@/components/shared/Navbar';
import FaqSection from '@/components/home/FaqSection';
import JsonLd from '@/components/seo/JsonLd';
import { faqItems } from '@/lib/faq';
import { normalizeLocale } from '@/lib/seo';

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = normalizeLocale((await params).locale);
  return (
    <main className="min-h-screen bg-white">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: locale,
          mainEntity: faqItems[locale].map((i) => ({
            '@type': 'Question',
            name: i.q,
            acceptedAnswer: { '@type': 'Answer', text: i.a },
          })),
        }}
      />
      <Navbar />
      <FaqSection locale={locale} headingLevel="h1" />
    </main>
  );
}