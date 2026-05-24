import type { Metadata } from 'next';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import DarkModeToggle from '../components/DarkModeToggle';
import MobileCtaBar from '../components/MobileCtaBar';
import ChatbotWidget from '../components/ChatbotWidget';

export const metadata: Metadata = {
  title: 'Agrinova Wellness | Direct Selling & FMCG Growth',
  description: 'Build your future with wellness, organic products and a premium direct selling opportunity designed for growth in India.',
  metadataBase: new URL('https://www.agrinovawellness.com'),
  openGraph: {
    title: 'Agrinova Wellness | Direct Selling & FMCG Growth',
    description: 'Build your future with wellness, organic products and a premium direct selling opportunity designed for growth in India.',
    type: 'website',
    locale: 'en_IN'
  },
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-hero-glow">
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <MobileCtaBar />
          <ChatbotWidget />
          <DarkModeToggle />
        </div>
      </body>
    </html>
  );
}
