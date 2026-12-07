import { faqItems, faqTitle } from '@/lib/faq';
import { normalizeLocale } from '@/lib/seo';

// Plain <details> elements: the full answers are in the server-rendered HTML (readable by crawlers and AI engines).
export default function FaqSection({ locale, headingLevel = 'h2' }: { locale: string; headingLevel?: 'h1' | 'h2' }) {
  const l = normalizeLocale(locale);
  const Heading = headingLevel;
  return (
    <section id="faq" className="py-16 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <Heading className="text-3xl md:text-4xl font-bold text-center mb-8" style={{ color: '#0b5d4b' }}>
          {faqTitle[l]}
        </Heading>
        <div className="space-y-3">
          {faqItems[l].map((item) => (
            <details key={item.q} className="rounded-2xl p-5 group" style={{ background: '#eaf2ed', border: '1px solid #0b5d4b33' }}>
              <summary className="cursor-pointer font-bold" style={{ color: '#0b5d4b' }}>{item.q}</summary>
              <p className="mt-3 text-gray-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}