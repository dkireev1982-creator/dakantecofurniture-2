import type { Metadata } from "next";
import { Montserrat, Unbounded, Russo_One, Rufina } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  weight: ["400", "700"],
});

export const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
});

export const russoOne = Russo_One({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  variable: "--font-russo-one",
});

export const rufina = Rufina({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-rufina",
});

export const metadata: Metadata = {
  title: "Дакант ЭкоМебель",
  description: "Курсовая работа",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${montserrat.variable} ${unbounded.variable} ${russoOne.variable} ${rufina.variable}`}>
      <body className={montserrat.className}> 
        {children}
        <Footer/>
      </body>
    </html>
  );
}
