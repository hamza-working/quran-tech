import { routeMetadata } from '@/lib/seo';

export const generateMetadata = routeMetadata(
  '/quiz',
  {
  "ar": "اختبر معلوماتك الدينية والعلمية والثقافية | القرآن والتكنولوجيا",
  "fr": "Quiz : testez vos connaissances religieuses, scientifiques et culturelles | Coran & Technologie",
  "en": "Quiz: test your religious, scientific and general knowledge | Quran & Technology"
},
  {
  "ar": "اختبارات تفاعلية في المعلومات الدينية والعلمية والثقافية للأطفال.",
  "fr": "Quiz interactifs de culture religieuse, scientifique et générale pour enfants.",
  "en": "Interactive quizzes on religious, scientific and general knowledge for children."
}
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}