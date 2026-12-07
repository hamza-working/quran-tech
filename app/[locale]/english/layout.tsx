import { routeMetadata } from '@/lib/seo';

export const generateMetadata = routeMetadata(
  '/english',
  {
  "ar": "تعلّم الإنجليزية خطوة بخطوة | القرآن والتكنولوجيا",
  "fr": "Apprendre l’anglais pas à pas | Coran & Technologie",
  "en": "Learn English step by step | Quran & Technology"
},
  {
  "ar": "تعلّم اللغة الإنجليزية خطوة بخطوة للأطفال.",
  "fr": "Apprenez l’anglais pas à pas, pour les enfants.",
  "en": "Learn English step by step, for children."
}
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}