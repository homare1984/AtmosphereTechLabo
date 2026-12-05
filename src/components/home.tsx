"use client";

import { LanguageProvider } from "./language-provider";
import { Header } from "./header";
import { Hero } from "./hero";
import { Products } from "./products";
import { Capabilities } from "./capabilities";
import { Journal } from "./journal";
import { LabContact } from "./lab-contact";
import { Footer } from "./footer";

export function Home() {
  return (
    <LanguageProvider>
      <div className="relative min-h-svh bg-void font-sans text-ink">
        <div aria-hidden className="noise" />
        <Header />
        <main>
          <Hero />
          <Products />
          <Capabilities />
          <Journal />
          <LabContact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
