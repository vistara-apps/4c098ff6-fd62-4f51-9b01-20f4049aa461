import type { Metadata } from 'next'
import { Providers } from './components/Providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'Onchain Comm Hub',
  description: 'Secure messaging and Farcaster alerts with onchain identity',
  openGraph: {
    title: 'Onchain Comm Hub',
    description: 'Secure messaging and Farcaster alerts with onchain identity',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
