'use client';

import AnimatedWords from '@/components/motion/AnimatedWords';
import { readableOn, textTone } from '@/lib/contrast';
import PageIcon from '@/components/shared/PageIcon';
import { GraduationCap } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import Navbar from '@/components/shared/Navbar';

export default function ProgramPage() {
  const t = useTranslations('program');
  const locale = useLocale();

  const levels = [
    {
      level: 1,
      age: '6-8',
      icon: '🌱',
      color: '#1f7a55',
      quran: {
        ar: ['حفظ قصار السور', 'سورة الفاتحة والإخلاص والفلق والناس', 'أحكام النون الساكنة'],
        fr: ['Mémorisation des courtes sourates', 'Al-Fatiha, Al-Ikhlas, Al-Falaq, An-Nas', 'Règles de la noon saakin'],
        en: ['Short surahs memorization', 'Al-Fatiha, Al-Ikhlas, Al-Falaq, An-Nas', 'Noon saakin rules'],
      },
      tech: {
        ar: ['مقدمة البرمجة بالألوان والأشكال', 'لعبة Scratch إسلامية بسيطة', 'مفهوم التسلسل والخطوات'],
        fr: ['Introduction à la programmation par couleurs', 'Jeu Scratch islamique simple', 'Concept de séquence'],
        en: ['Intro to programming with colors', 'Simple Islamic Scratch game', 'Sequence concept'],
      },
    },
    {
      level: 2,
      age: '8-10',
      icon: '⭐',
      color: '#c9a24a',
      quran: {
        ar: ['حفظ جزء عم كاملاً', 'أحكام التجويد الأساسية', 'مسابقات الحفظ بين الأطفال'],
        fr: ['Mémorisation du Juz Amma complet', 'Règles de tajwid de base', 'Concours de mémorisation'],
        en: ['Full Juz Amma memorization', 'Basic tajweed rules', 'Memorization competitions'],
      },
      tech: {
        ar: ['برمجة Scratch متقدمة', 'مقدمة micro:bit والروبوتيكس', 'مشروع روبوت بسيط'],
        fr: ['Scratch avancé', 'Introduction micro:bit et robotique', 'Projet robot simple'],
        en: ['Advanced Scratch', 'micro:bit and robotics intro', 'Simple robot project'],
      },
    },
    {
      level: 3,
      age: '10-12',
      icon: '👑',
      color: '#b8893a',
      quran: {
        ar: ['حفظ جزء تبارك', 'قواعد التجويد الكاملة', 'تسجيل وتحليل التلاوة بالذكاء الاصطناعي'],
        fr: ['Mémorisation du Juz Tabarak', 'Règles complètes du tajwid', 'Enregistrement et analyse par IA'],
        en: ['Juz Tabarak memorization', 'Complete tajweed rules', 'AI-powered recitation analysis'],
      },
      tech: {
        ar: ['بناء تطبيق بسيط', 'روبوت ذكي للتجويد', 'مقدمة الذكاء الاصطناعي للأطفال'],
        fr: ['Construire une application simple', 'Robot intelligent pour le tajwid', 'Introduction à l\'IA pour enfants'],
        en: ['Build a simple app', 'Smart tajweed robot', 'AI intro for children'],
      },
    },
  ];

  const getLang = (obj: {ar: string[], fr: string[], en: string[]}) => {
    if (locale === 'fr') return obj.fr;
    if (locale === 'en') return obj.en;
    return obj.ar;
  };

  return (
    <main className="min-h-screen" style={{background: 'linear-gradient(135deg, #eaf2ed 0%, #faf3dc 100%)'}}>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-12">

        <div className="text-center mb-12">
          <PageIcon icon={GraduationCap} />
          <h1 className="text-4xl font-bold" style={{color: '#0b5d4b'}}><AnimatedWords text={t('title')} /></h1>
          <p className="text-gray-400 mt-3 text-lg">{t('subtitle')}</p>
        </div>

        <div className="space-y-8">
          {levels.map((lvl) => (
            <div key={lvl.level} data-reveal className="bg-white rounded-3xl shadow-lg overflow-hidden" style={{border: `1px solid ${lvl.color}`}}>

              {/* رأس المستوى */}
              <div className="p-6 flex items-center gap-4" style={{background: lvl.color, color: readableOn(lvl.color)}}>
                <span className="text-5xl">{lvl.icon}</span>
                <div>
                  <h2 className="text-2xl font-bold">
                    {locale === 'ar' ? `المستوى ${lvl.level}` : locale === 'fr' ? `Niveau ${lvl.level}` : `Level ${lvl.level}`}
                  </h2>
                  <p className="opacity-80">{lvl.age} {locale === 'ar' ? 'سنوات' : locale === 'fr' ? 'ans' : 'years'}</p>
                </div>
              </div>

              {/* المحتوى */}
              <div className="grid md:grid-cols-2 gap-6 p-6">
                <div className="rounded-2xl p-5" style={{background: '#eaf2ed'}}>
                  <h3 className="text-lg font-bold mb-3" style={{color: '#0b5d4b'}}>📖 {t('quran')}</h3>
                  <ul className="space-y-2">
                    {getLang(lvl.quran).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                        <span style={{color: '#1f7a55'}}>✅</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl p-5" style={{background: '#faf3dc'}}>
                  <h3 className="text-lg font-bold mb-3" style={{color: '#8f6b1c'}}>💻 {t('tech')}</h3>
                  <ul className="space-y-2">
                    {getLang(lvl.tech).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                        <span style={{color: '#c9a24a'}}>✅</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* قسم تعلم البرمجة للأطفال */}
        <div className="mt-12 bg-white rounded-3xl p-8" style={{border: '1px solid #1f7a55'}}>
          <div data-reveal className="text-center mb-8">
            <div className="text-5xl mb-3">🎮</div>
            <h2 className="text-3xl font-bold" style={{color: '#0b5d4b'}}>
              {locale === 'ar' ? 'تعلم البرمجة بالألعاب' : locale === 'fr' ? 'Apprendre à coder en jouant' : 'Learn Coding by Playing'}
            </h2>
            <p className="text-gray-400 mt-2">
              {locale === 'ar' ? 'اختر مستواك وابدأ التعلم' : locale === 'fr' ? 'Choisissez votre niveau et commencez' : 'Choose your level and start learning'}
            </p>
          </div>

          <div data-reveal data-reveal-stagger className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🐢',
                titleAr: 'المبتدئ', titleFr: 'Débutant', titleEn: 'Beginner',
                descAr: 'تعلم البرمجة بالتسلسل والألوان', descFr: 'Apprendre avec des séquences et couleurs', descEn: 'Learn with sequences and colors',
                color: '#1f7a55',
                href: 'https://scratch.mit.edu/projects/editor/',
              },
              {
                icon: '🦊',
                titleAr: 'المتوسط', titleFr: 'Intermédiaire', titleEn: 'Intermediate',
                descAr: 'الحلقات والشروط والمتغيرات', descFr: 'Boucles, conditions et variables', descEn: 'Loops, conditions and variables',
                color: '#c9a24a',
                href: 'https://scratch.mit.edu/projects/editor/',
              },
              {
                icon: '🦅',
                titleAr: 'المتقدم', titleFr: 'Avancé', titleEn: 'Advanced',
                descAr: 'مشاريع كاملة وألعاب إسلامية', descFr: 'Projets complets et jeux islamiques', descEn: 'Full projects and Islamic games',
                color: '#b8893a',
                href: 'https://scratch.mit.edu/projects/editor/',
              },
            ].map((card, i) => (
              <a
                key={i}
                href={card.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl p-6 text-center block transition hover:scale-105"
                style={{background: `${card.color}15`, border: `1.5px solid ${card.color}`}}
              >
                <div className="text-5xl mb-3">{card.icon}</div>
                <h3 className="font-bold text-lg mb-2" style={{color: textTone(card.color)}}>
                  {locale === 'ar' ? card.titleAr : locale === 'fr' ? card.titleFr : card.titleEn}
                </h3>
                <p className="text-gray-500 text-sm">
                  {locale === 'ar' ? card.descAr : locale === 'fr' ? card.descFr : card.descEn}
                </p>
                <div className="mt-4 font-bold text-sm py-2 px-4 rounded-full inline-block" style={{background: card.color, color: readableOn(card.color)}}>
                  {locale === 'ar' ? 'ابدأ الآن' : locale === 'fr' ? 'Commencer' : 'Start Now'}
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}