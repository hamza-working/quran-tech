import { routeMetadata } from '@/lib/seo';

export const generateMetadata = routeMetadata(
  '/technology',
  {
  "ar": "التكنولوجيا للأطفال: من البرمجة إلى الذكاء الاصطناعي | القرآن والتكنولوجيا",
  "fr": "Technologie pour enfants : de la programmation à l’IA | Coran & Technologie",
  "en": "Technology for kids: from programming to AI | Quran & Technology"
},
  {
  "ar": "من البرمجة بـ Scratch إلى الروبوتيكس والذكاء الاصطناعي بطريقة ممتعة للأطفال.",
  "fr": "De la programmation avec Scratch à la robotique et à l’IA, de façon ludique pour les enfants.",
  "en": "From Scratch programming to robotics and AI, in a fun way for children."
}
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}