import './globals.css'

export const metadata = {
  title: 'Interactive Study Tool',
  description: 'AI-powered economics study companion',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children} 
      </body>
    </html>
  )
}