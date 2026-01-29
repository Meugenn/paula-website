"use client";

import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhomWeHelped } from "@/components/WhomWeHelped";
import { Updates } from "@/components/Updates";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <WhomWeHelped />
        <Updates />
        <Contact />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
