import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';
import { LanguageProvider } from '@/context/LanguageContext';

const siteUrl = 'https://zubair-medical-complex-jhelum.vercel.app';
const title = 'Zubair Medical Complex Jhelum | Specialist Doctors & Hospital';
const description =
  'Zubair Medical Complex Jhelum - Medical Specialist, Gynecologist, Rheumatologist & Laparoscopic Surgeon. Book appointment: 0315-6621341';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Zubair Medical Complex',
    'Zubair Medical Complex Jhelum',
    'best hospital in Jhelum',
    'doctor appointment Jhelum',
    'Medical Specialist in Jhelum',
    'Gynecologist in Jhelum',
    'Rheumatologist in Jhelum',
    'Laparoscopic Surgeon in Jhelum',
    'hospital Kala Gujran Jhelum',
    'Healthcare Jhelum',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Zubair Medical Complex Jhelum',
    title,
    description,
    images: [
      {
        url: '/logo.png',
        alt: 'Zubair Medical Complex Jhelum',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/logo.png'],
  },
};

const hospitalSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hospital',
  name: 'Zubair Medical Complex Jhelum',
  url: siteUrl,
  telephone: '+92-315-6621341',
  slogan: 'Your Health, Our Expertise',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Main G.T. Road, Near Suzuki Motors & Near PSO, Raja Colony, Kala Gujran',
    addressLocality: 'Jhelum',
    addressRegion: 'Punjab',
    addressCountry: 'PK',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    opens: '09:00',
    closes: '20:00',
  },
  medicalSpecialty: ['Gynecologic', 'Rheumatologic', 'Surgical'],
  department: [
    {
      '@type': 'Physician',
      name: 'Dr. Syed Zubair Younis',
      medicalSpecialty: 'Medical Specialist',
    },
    {
      '@type': 'Physician',
      name: 'Dr. Fozzia Choudhary',
      medicalSpecialty: 'Gynecologic',
    },
    {
      '@type': 'Physician',
      name: 'Dr. Muhammad Arshad',
      medicalSpecialty: 'Rheumatologic',
    },
    {
      '@type': 'Physician',
      name: 'Dr. Umar Farooq',
      medicalSpecialty: 'Surgical',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased selection:bg-[#1E90FF] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900 focus:shadow"
        >
          Skip to content
        </a>
        <LanguageProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <WhatsAppFloatingButton />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
