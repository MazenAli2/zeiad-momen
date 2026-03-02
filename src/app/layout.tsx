import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "زياد مؤمن | خبير ميديا باينج",
  description: "بورتفوليو زياد مؤمن - خبير ميديا باينج معتمد لمساعدة الشركات على بناء ومضاعفة الأرباح من خلال الحملات الإعلانية.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} antialiased bg-gray-50 text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
