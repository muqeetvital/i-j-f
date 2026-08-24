import type { Metadata } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-serif',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Ikram Jewellers | Est. 1960 | Pure Gold & Diamond Jewelry',
  description:
    'Ikram Jewellers - Faisalabad. Established since 1960. Exquisite 24K, 22K, 21K gold and diamond jewelry. View live gold rates, calculate gold values, and book customized design appointments.',
  keywords: [
    'Ikram Jewellers',
    'Gold rate Faisalabad',
    'Gold rate today Pakistan',
    'Faisalabad jewelers',
    'Chase Up Plaza Satiyana Road',
    'gold rate tola',
    'bridal jewelry Pakistan',
  ],
  icons: {
    icon: '/assets/logo.png',
    shortcut: '/assets/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg-primary text-text-primary">
        {children}
      </body>
    </html>
  );
}
