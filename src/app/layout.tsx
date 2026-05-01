import type { Metadata } from 'next'
import { Unbounded, Nunito } from 'next/font/google'
import './globals.css'

const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '700', '900'],
  variable: '--font-unbounded',
})

const nunito = Nunito({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '700'],
  variable: '--font-nunito',
})

export const metadata: Metadata = {
  title: "Tiramiss'u — авторская кондитерская",
  description: 'Авторские десерты с оригинальным вкусом. Тирамису, тарты, чизкейки — всё сделано с любовью.',
  openGraph: {
    title: "Tiramiss'u",
    description: 'авторская кондитерская',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={`${unbounded.variable} ${nunito.variable} font-body`}>
        {children}
      </body>
    </html>
  )
}
