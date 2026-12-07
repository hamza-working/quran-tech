import { routeMetadata } from '@/lib/seo';

export const generateMetadata = routeMetadata(
  '/french',
  {
  "ar": "تعلّم الفرنسية خطوة بخطوة | القرآن والتكنولوجيا",
  "fr": "Apprendre le français pas à pas | Coran & Technologie",
  "en": "Learn French step by step | Quran & Technology"
},
  {
  "ar": "تعلّم اللغة الفرنسية خطوة بخطوة للأطفال.",
  "fr": "Apprenez le français pas à pas, pour les enfants.",
  "en": "Learn French step by step, for children."
}
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}