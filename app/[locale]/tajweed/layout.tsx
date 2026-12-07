import { routeMetadata } from '@/lib/seo';

export const generateMetadata = routeMetadata(
  '/tajweed',
  {
  "ar": "تعلّم التجويد بأمثلة وصوتيات | القرآن والتكنولوجيا",
  "fr": "Apprendre le tajwid avec exemples et audio | Coran & Technologie",
  "en": "Learn Tajweed with examples and audio | Quran & Technology"
},
  {
  "ar": "تعلّم أحكام التجويد بأمثلة وصوتيات مناسبة للأطفال والمبتدئين.",
  "fr": "Apprenez les règles du tajwid avec exemples et audio, adaptés aux enfants et débutants.",
  "en": "Learn the rules of tajweed with examples and audio, suited to children and beginners."
}
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}