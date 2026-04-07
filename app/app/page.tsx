"use client";

import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { ProjetoSection } from "./components/ProjetoSection";
import { FasesSection } from "./components/FasesSection";
import { RagSection } from "./components/RagSection";
import { InfraSection } from "./components/InfraSection";
import { InvestimentoSection } from "./components/InvestimentoSection";
import { ParceriaSection } from "./components/ParceriaSection";
import { BeneficiosSection } from "./components/BeneficiosSection";
import { FooterSection } from "./components/FooterSection";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <ProjetoSection />
        <FasesSection />
        <RagSection />
        <InfraSection />
        <InvestimentoSection />
        <ParceriaSection />
        <BeneficiosSection />
        <FooterSection />
      </main>
    </>
  );
}
