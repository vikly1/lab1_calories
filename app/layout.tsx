import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Счетчик калорий",
  description: "Калькулятор суточной нормы калорий",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
