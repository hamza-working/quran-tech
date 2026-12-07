import { routeMetadata } from '@/lib/seo';

export const generateMetadata = routeMetadata(
  '/contact',
  {
  "ar": "تواصل معنا | القرآن والتكنولوجيا",
  "fr": "Contactez-nous | Coran & Technologie",
  "en": "Contact us | Quran & Technology"
},
  {
  "ar": "تواصل معنا عبر واتساب أو البريد الإلكتروني للاستفسار عن برنامج القرآن والتكنولوجيا.",
  "fr": "Contactez-nous par WhatsApp ou e-mail pour toute question sur le programme Coran & Technologie.",
  "en": "Contact us via WhatsApp or email with any question about the Quran & Technology program."
}
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}