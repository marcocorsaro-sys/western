import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WesternItalia — Equitazione Western e Quarter Horse",
  description:
    "Il portale italiano dedicato all'equitazione western e ai Quarter Horse. Calendario eventi, discipline, futurity, ranking, allevamenti, marketplace e cultura del mondo western in Italia.",
  keywords: [
    "equitazione western",
    "quarter horse",
    "western italia",
    "reining",
    "cutting",
    "futurity",
    "cavalli western",
  ],
  openGraph: {
    title: "WesternItalia — Equitazione Western e Quarter Horse",
    description:
      "Il portale italiano dedicato all'equitazione western e ai Quarter Horse.",
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" suppressHydrationWarning>
      <body
        className={`${playfairDisplay.variable} ${inter.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <ChatBot />
        </ThemeProvider>
      </body>
    </html>
  );
}
