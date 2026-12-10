import type { Metadata } from 'next';
import './globals.css';
import './site-overrides.css';
import './polish.css';

const siteUrl = 'https://ksdoss.org';
const brandLogo = '/logo.jpg';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Knowledge Spear Development Organization (KSDO) | South Sudan', template: '%s | KSDO South Sudan' },
  description: 'Knowledge Spear Development Organization (KSDO) is a South Sudanese non-profit advancing inclusive education, scholarships, teacher development, youth empowerment and community development.',
  applicationName: 'Knowledge Spear Development Organization',
  keywords: ['Knowledge Spear Development Organization', 'KSDO South Sudan', 'education in South Sudan', 'scholarships in South Sudan', 'inclusive education', 'teacher development', 'youth empowerment', 'child protection', 'community development', 'Juba South Sudan NGO'],
  alternates: { canonical: '/' },
  icons: { icon: [{ url: '/icon.jpg', type: 'image/jpeg' }], shortcut: [{ url: '/icon.jpg', type: 'image/jpeg' }], apple: [{ url: '/apple-icon.jpg', type: 'image/jpeg' }] },
  openGraph: { title: 'Knowledge Spear Development Organization (KSDO)', description: 'Knowledge is Freedom. Expanding access to inclusive education and strengthening communities across South Sudan.', url: siteUrl, siteName: 'Knowledge Spear Development Organization', type: 'website', locale: 'en_US', images: [{ url: brandLogo, width: 774, height: 774, alt: 'Official Knowledge Spear Development Organization logo' }] },
  twitter: { card: 'summary_large_image', title: 'Knowledge Spear Development Organization (KSDO)', description: 'Knowledge is Freedom. Advancing inclusive education and community development in South Sudan.', images: [brandLogo] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
};

const organizationJsonLd = { '@context': 'https://schema.org', '@type': 'NGO', name: 'Knowledge Spear Development Organization', alternateName: 'KSDO', url: siteUrl, logo: `${siteUrl}/logo.jpg`, image: `${siteUrl}/logo.jpg`, email: 'info@ksdoss.org', telephone: ['+211 921 300937', '+211 925 252174'], foundingDate: '2023-12', address: { '@type': 'PostalAddress', streetAddress: 'Agoth-Chithiik Building, Hai Referendum', addressLocality: 'Juba', addressCountry: 'SS' }, slogan: 'Knowledge is Freedom', description: 'A South Sudanese non-profit, non-political organization advancing inclusive education, scholarships, teacher development, youth empowerment and community development.', areaServed: { '@type': 'Country', name: 'South Sudan' }, contactPoint: { '@type': 'ContactPoint', contactType: 'general enquiries', email: 'info@ksdoss.org', telephone: '+211 921 300937', areaServed: 'SS', availableLanguage: 'English' } };
const websiteJsonLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Knowledge Spear Development Organization', alternateName: 'KSDO', url: siteUrl, inLanguage: 'en' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />{children}</body></html>;
}