import './globals.css'

export const metadata = {
  title: 'Khorashadizadeh | Portfolio',
  description: 'سایت شخصی مهندس سید علی خراشادی زاده',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <body className="bg-[#050505] text-gray-100 antialiased font-sans selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  )
}
