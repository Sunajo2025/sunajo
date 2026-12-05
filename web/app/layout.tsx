import ScrollToTopButton from '@/components/ScrollToTopButton'
import './globals.css'
import { Raleway, Poppins } from 'next/font/google'
import type { Metadata } from 'next'
import { siteUrl } from '@/lib/seo'

const raleway = Raleway({
  variable: '--font-raleway',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
})

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Sunajo | IT Consulting, Web Development & Digital Marketing',
    template: '%s | Sunajo',
  },
  description:
    'Sunajo helps businesses plan and build websites, mobile apps, AI automations, and digital marketing campaigns.',
  applicationName: 'Sunajo',
  authors: [{ name: 'Sunajo Technologies', url: siteUrl }],
  creator: 'Sunajo Technologies',
  publisher: 'Sunajo Technologies',
  icons: {
    icon: '/sunajo_icon.png',
    shortcut: '/sunajo_icon.png',
    apple: '/sunajo_icon.png',
  },
  category: 'technology',
};


type RootLayoutProps = {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${raleway.className} ${poppins.className} ${raleway.variable} ${poppins.variable} bg-[#0a1420] text-white antialiased`}
        suppressHydrationWarning
      >
        <main>{children}</main>
        <ScrollToTopButton/>
      </body>
    </html>
  )
}
