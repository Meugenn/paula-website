"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { About } from "@/components/About";

export default function AboutPage() {
  return (
    <LanguageProvider>
      <main className="min-h-screen">
        <Navbar />
        <About />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
