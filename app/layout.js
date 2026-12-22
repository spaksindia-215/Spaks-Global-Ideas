import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: {
    default: 'Spaks Global Ideas — Cleaning Products & Raw Materials at Factory Rates',
    template: '%s — Spaks Global Ideas',
  },
  description:
    'Spaks Global Ideas, Delhi — cleaning product concentrates, colours, perfumes and thickners at GST-paid factory rates.',
  applicationName: 'Spaks Global Ideas',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b1f4b',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
