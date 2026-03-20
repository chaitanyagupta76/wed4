import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import SplashScreen from "../components/SplashScreen";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: "Vikram & Anjali - Royal Wedding",
  description: "Join us in celebrating the union of Vikram & Anjali.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${playfair.variable} antialiased min-h-screen overflow-x-hidden w-full`}
        style={{
          background: '#091321',
          fontFamily: 'var(--font-playfair), Georgia, serif',
        }}
        suppressHydrationWarning
      >
        <SplashScreen />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
