import type {Metadata} from 'next';
import './globals.css';
import {Vazirmatn} from 'next/font/google';

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'Khorashadizadeh Site',
  description: 'A Next.js site for Khorashadizadeh',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
