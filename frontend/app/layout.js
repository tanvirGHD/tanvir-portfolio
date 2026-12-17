import Script from 'next/script';
import './globals.css';
import Tracker from '@/components/Tracker';

export const metadata = {
  title: {
    default: 'Tanvir Ahammad — Shopify, Squarespace & MERN Developer',
    template: '%s | Tanvir Ahammad'
  },
  description: 'Md. Tanvir Ahammad builds Shopify storefronts, Squarespace websites and full-stack MERN products from Dhaka, Bangladesh — clean design, fast and smooth customer journeys.',
  keywords: ['Tanvir Ahammad', 'Shopify developer', 'Squarespace developer', 'MERN developer', 'Next.js', 'Liquid', 'Dhaka', 'Bangladesh'],
  authors: [{ name: 'Md. Tanvir Ahammad' }],
  creator: 'Md. Tanvir Ahammad',
  openGraph: {
    type: 'website',
    title: 'Tanvir Ahammad — Shopify, Squarespace & MERN Developer',
    description: 'Storefronts and full-stack products with clean design and fast, smooth customer journeys.',
    siteName: 'Tanvir Ahammad Portfolio',
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tanvir Ahammad — Shopify, Squarespace & MERN Developer',
    description: 'Storefronts and full-stack products with clean design and fast, smooth customer journeys.'
  },
  robots: { index: true, follow: true }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#07141f' },
    { media: '(prefers-color-scheme: light)', color: '#f4f9fb' }
  ]
};

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><head>
    <Script id="theme-init" strategy="beforeInteractive">
      {`try{document.documentElement.dataset.theme=localStorage.mode||'dark'}catch(e){}`}
    </Script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" />
  </head><body><Tracker />{children}</body></html>;
}
