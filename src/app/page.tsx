'use client';

import React, { useCallback } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { EditorialHero } from "@/components/ui/editorial-hero";
import { FlagshipManifesto } from "@/components/ui/flagship-manifesto";
import { EditorialProcess } from "@/components/ui/editorial-process";
import { EditorialPortfolio } from "@/components/ui/editorial-portfolio";
import { FlagshipServices } from "@/components/ui/flagship-services";
import { EditorialTestimonials } from "@/components/ui/editorial-testimonials";
import { EditorialCTA } from "@/components/ui/editorial-cta";

export default function Home() {
  const { t } = useLanguage();

  const openContact = useCallback(() => {
    const btn = document.querySelector<HTMLButtonElement>('header button[class*="bg-gold"]');
    if (btn) btn.click();
  }, []);

  return (
    <main className="relative w-full overflow-x-hidden bg-ink">
      {/* 1. HERO FLAGSHIP DA ELION STUDIO (KINETIC TYPOGRAPHY + INK SCROLLYTELLING) */}
      <EditorialHero onStartProject={openContact} />

      {/* 2. MANIFESTO / FILOSOFIA (ENSAIO VISUAL EM PAPEL OFF-WHITE ARCHES) */}
      <FlagshipManifesto />

      {/* 3. O PROCESSO (ENGENHARIA + ARTE EM 4 ETAPAS) */}
      <EditorialProcess />

      {/* 4. PORTFÓLIO (SHOWROOM EDITORIAL + LENTE DE CURADORIA HUMANA) */}
      <EditorialPortfolio />

      {/* 5. SERVIÇOS & SOLUÇÕES (EDIÇÕES & CAPÍTULOS AUTORAIS) */}
      <FlagshipServices />

      {/* 6. DEPOIMENTOS (VOZES DE AUTORIDADE / COLUNAS DE OPINIÃO) */}
      <EditorialTestimonials />

      {/* 7. CTA FINAL (CONVITE INTIMISTA + DADOS OFICIAIS DE CONTACTO) */}
      <EditorialCTA onStartProject={openContact} />
    </main>
  );
}