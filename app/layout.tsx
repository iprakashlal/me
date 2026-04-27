import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'I am Prakash Lal | Frontend Specialist',
  description: 'Digital experience in Web Development, and an innate ability to change the experience of any web portal.',
  keywords: 'prakash, lal, web developer, UI, UX, javascript, frontend',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://kit.fontawesome.com/675dda4c19.js" rel="stylesheet" />
      </head>
      <body className="font-quicksand">
        {children}
      </body>
    </html>
  )
}
