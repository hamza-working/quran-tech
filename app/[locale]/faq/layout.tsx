import { routeMetadata } from '@/lib/seo';

export const generateMetadata = routeMetadata(
  '/faq',
  {
  "ar": "الأسئلة الشائعة عن برنامج القرآن والتكنولوجيا للأطفال | القرآن والتكنولوجيا",
  "fr": "Questions fréquentes sur le programme Coran & Technologie | Coran & Technologie",
  "en": "FAQ — Quran & Technology program for children | Quran & Technology"
},
  {
  "ar": "إجابات عن الفئة العمرية والمستويات الثلاثة وحفظ القرآن وتعلم البرمجة والروبوتيكس والذكاء الاصطناعي للأطفال من 6 إلى 12 سنة.",
  "fr": "Réponses sur l’âge, les trois niveaux, la mémorisation du Coran, la programmation, la robotique et l’IA pour les enfants de 6 à 12 ans.",
  "en": "Answers about age range, the three levels, Quran memorization, programming, robotics and AI for children aged 6 to 12."
}
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}