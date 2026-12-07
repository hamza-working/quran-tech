import { routeMetadata, BASE_URL } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export const generateMetadata = routeMetadata(
  '/program',
  {
  "ar": "البرنامج التعليمي: ثلاثة مستويات تجمع حفظ القرآن والتكنولوجيا للأطفال | القرآن والتكنولوجيا",
  "fr": "Programme : trois niveaux alliant mémorisation du Coran et technologie | Coran & Technologie",
  "en": "Program: three levels combining Quran memorization and technology for kids | Quran & Technology"
},
  {
  "ar": "المستوى 1 (6–8 سنوات) قصار السور وScratch، المستوى 2 (8–10) جزء عمّ وmicro:bit، المستوى 3 (10–12) جزء تبارك وبناء تطبيق ومقدمة الذكاء الاصطناعي.",
  "fr": "Niveau 1 (6–8 ans) courtes sourates et Scratch, niveau 2 (8–10) Juz Amma et micro:bit, niveau 3 (10–12) Juz Tabarak, application et initiation à l’IA.",
  "en": "Level 1 (6–8) short surahs and Scratch, Level 2 (8–10) Juz Amma and micro:bit, Level 3 (10–12) Juz Tabarak, a simple app and AI introduction."
}
);

const levels = [
  { n: 1, age: '6-8', name: 'Level 1 — Short surahs and first steps in programming', about: 'Memorization of short surahs (Al-Fatiha, Al-Ikhlas, Al-Falaq, An-Nas), noon saakin rules, intro to programming and a simple Islamic Scratch game.' },
  { n: 2, age: '8-10', name: 'Level 2 — Juz Amma, basic tajweed, Scratch and micro:bit', about: 'Full Juz Amma memorization, basic tajweed rules, memorization competitions, advanced Scratch and a simple micro:bit robot project.' },
  { n: 3, age: '10-12', name: 'Level 3 — Juz Tabarak, full tajweed, apps and AI', about: 'Juz Tabarak memorization, complete tajweed rules, AI-powered recitation analysis, building a simple app and an AI introduction for children.' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: levels.map((l, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Course',
              name: l.name,
              description: l.about,
              educationalLevel: `Ages ${l.age}`,
              typicalAgeRange: l.age,
              teaches: ['Quran memorization', 'Tajweed', 'Programming', 'Robotics', 'Artificial intelligence'],
              provider: { '@type': 'EducationalOrganization', name: 'القرآن والتكنولوجيا (Quran & Technology)', url: BASE_URL },
            },
          })),
        }}
      />
      {children}
    </>
  );
}