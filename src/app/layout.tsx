import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from './components/Layout/Header'
import { ThemeProvider } from 'next-themes'
import Footer from './components/Layout/Footer'
import ScrollToTop from './components/ScrollToTop'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Sagheer Hussain | Full Stack Developer USA | MERN Stack Expert',
  description: 'Hire Sagheer Hussain, a Top Full Stack Developer in the USA. Expert in MERN Stack, React.js, Node.js, Next.js, and Custom Web Applications.',
  keywords: 'Hire Full Stack Developer, MERN Stack Developer USA, React Developer for Hire, Node.js Developer USA, Custom Web Application Developer, SaaS Developer, Freelance Web Developer USA, Sagheer Hussain, HeerAi Pro',
  openGraph: {
    title: 'Sagheer Hussain - Full Stack Developer USA',
    description: 'Expert MERN Stack and Custom SaaS Developer for high-performance applications.',
    url: 'https://heeraipro.com',
    siteName: 'HeerAi Pro',
    images: [
      {
        url: '/favicon.ico',
        width: 1200,
        height: 630,
        alt: 'Sagheer Hussain - Full Stack Developer USA',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sagheer Hussain | Full Stack Developer USA',
    description: 'Hire the best MERN Stack and React Developer in the USA.',
    creator: '@heeraipro',
    images: ['/favicon.ico'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sagheer Hussain",
    "url": "https://heeraipro.com",
    "jobTitle": "Full Stack Developer",
    "worksFor": {
      "@type": "Organization",
      "name": "HeerAi Pro"
    },
    "sameAs": [
      "https://www.linkedin.com/in/sagheerhussain",
      "https://github.com/sagheerhussain"
    ],
    "description": "Full Stack Developer specializing in the MERN stack, React.js, and Node.js backend development."
  };

  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased dark:bg-darkmode bg-white text-darkblue dark:text-white transition-colors duration-300`}>
        <ThemeProvider
          attribute='class'
          enableSystem={false}
          defaultTheme='dark'>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
