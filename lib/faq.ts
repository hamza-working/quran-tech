import type { Locale } from './seo';

export type FaqItem = { q: string; a: string };

// Answers only state facts already present on the site (program levels, ages, content, location).
export const faqTitle: Record<Locale, string> = {
  ar: 'الأسئلة الشائعة',
  fr: 'Questions fréquentes',
  en: 'Frequently Asked Questions',
};

export const faqItems: Record<Locale, FaqItem[]> = {
  ar: [
    { q: 'ما هي منصة «القرآن والتكنولوجيا»؟', a: 'منصة تعليمية في المغرب تجمع بين حفظ القرآن الكريم وتعلّم التكنولوجيا (البرمجة بـ Scratch، والروبوتيكس بـ micro:bit، ومقدمة في الذكاء الاصطناعي) للأطفال من 6 إلى 12 سنة.' },
    { q: 'ما الفئة العمرية المناسبة للبرنامج؟', a: 'البرنامج موجّه للأطفال من 6 إلى 12 سنة، ويتوزع على ثلاثة مستويات: المستوى الأول (6–8 سنوات)، والمستوى الثاني (8–10 سنوات)، والمستوى الثالث (10–12 سنة).' },
    { q: 'كيف يحفظ الطفل القرآن في البرنامج؟', a: 'يتدرج الطفل مع مستواه: قصار السور (الفاتحة والإخلاص والفلق والناس) في المستوى الأول، ثم جزء عمّ كاملاً في المستوى الثاني، ثم جزء تبارك في المستوى الثالث، مع تعلّم أحكام التجويد ومسابقات الحفظ.' },
    { q: 'ماذا يتعلم الطفل في الجانب التكنولوجي؟', a: 'يبدأ بمقدمة البرمجة وألعاب Scratch بسيطة، ثم برمجة Scratch متقدمة وروبوت micro:bit بسيط، وصولاً إلى بناء تطبيق بسيط ومقدمة الذكاء الاصطناعي للأطفال.' },
    { q: 'هل يمكنني قراءة القرآن والاستماع إليه في المنصة؟', a: 'نعم، تتيح المنصة قراءة المصحف الشريف برواية حفص وورش، والاستماع إلى التلاوة، مع صفحة لتعلّم أحكام التجويد بأمثلة وصوتيات.' },
    { q: 'كيف أسجّل طفلي؟', a: 'يمكنك التسجيل من صفحة «سجل الآن»، أو التواصل معنا عبر صفحة «تواصل» للاستفسار قبل التسجيل.' },
    { q: 'من يقف وراء المنصة؟', a: 'المنصة من تصميم وتطوير عليوي حمزة، وهي مشروع تعليمي مقرّه المغرب.' },
  ],
  fr: [
    { q: 'Qu’est-ce que la plateforme « Coran & Technologie » ?', a: 'Une plateforme éducative au Maroc qui associe la mémorisation du Coran et l’apprentissage de la technologie (programmation avec Scratch, robotique avec micro:bit, initiation à l’IA) pour les enfants de 6 à 12 ans.' },
    { q: 'Quel âge pour le programme ?', a: 'Le programme s’adresse aux enfants de 6 à 12 ans, en trois niveaux : niveau 1 (6–8 ans), niveau 2 (8–10 ans) et niveau 3 (10–12 ans).' },
    { q: 'Comment l’enfant mémorise-t-il le Coran ?', a: 'Selon son niveau : les courtes sourates (Al-Fatiha, Al-Ikhlas, Al-Falaq, An-Nas) au niveau 1, le Juz Amma complet au niveau 2, puis le Juz Tabarak au niveau 3, avec l’apprentissage du tajwid et des concours de mémorisation.' },
    { q: 'Que découvre l’enfant côté technologie ?', a: 'Une introduction à la programmation et un jeu Scratch simple, puis Scratch avancé et un petit robot micro:bit, jusqu’à la création d’une application simple et une initiation à l’IA pour enfants.' },
    { q: 'Peut-on lire et écouter le Coran sur la plateforme ?', a: 'Oui : le Mushaf est disponible en lecture selon les récits Hafs et Warsh, avec écoute de la récitation et une page de tajwid avec exemples audio.' },
    { q: 'Comment inscrire mon enfant ?', a: 'Utilisez la page « Inscription », ou contactez-nous via la page Contact pour poser vos questions avant l’inscription.' },
    { q: 'Qui est derrière la plateforme ?', a: 'La plateforme a été conçue et développée par Alioui Hamza (عليوي حمزة), dans le cadre d’un projet éducatif basé au Maroc.' },
  ],
  en: [
    { q: 'What is the “Quran & Technology” platform?', a: 'An educational platform in Morocco that combines Quran memorization with technology learning (Scratch programming, micro:bit robotics and an introduction to AI) for children aged 6 to 12.' },
    { q: 'What age is the program for?', a: 'The program is for children aged 6 to 12, in three levels: Level 1 (ages 6–8), Level 2 (ages 8–10) and Level 3 (ages 10–12).' },
    { q: 'How do children memorize the Quran in the program?', a: 'According to their level: short surahs (Al-Fatiha, Al-Ikhlas, Al-Falaq, An-Nas) in Level 1, the full Juz Amma in Level 2, and Juz Tabarak in Level 3, along with tajweed rules and memorization competitions.' },
    { q: 'What do children learn on the technology side?', a: 'They start with an introduction to programming and a simple Scratch game, then advanced Scratch and a simple micro:bit robot, and finally build a simple app and get an introduction to AI for kids.' },
    { q: 'Can I read and listen to the Quran on the platform?', a: 'Yes. The Mushaf can be read in the Hafs and Warsh narrations, with recitation audio and a tajweed page with examples and audio.' },
    { q: 'How do I register my child?', a: 'Use the “Register now” page, or contact us through the Contact page if you have questions before registering.' },
    { q: 'Who is behind the platform?', a: 'The platform was designed and developed by Alioui Hamza (عليوي حمزة) as an educational project based in Morocco.' },
  ],
};