'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export function EditorialTestimonials() {
  const { t } = useLanguage();

  const REVIEWS = [
    {
      colHeader: "COLUNA DE OPINIÃO N.º 01",
      quotePt: "A automação de orçamentos e agendamentos pelo WhatsApp transformou a nossa operação diária. Eliminámos horas de tarefas manuais repetitivas preservando o toque humano e o carinho com o cliente.",
      quoteEn: "Automating quotes and bookings via WhatsApp transformed our daily operations. We eliminated hours of repetitive manual tasks while preserving human touch and care.",
      author: "Grande Brilho",
      rolePt: "Detalhamento Automóvel & Oficina",
      roleEn: "Automotive Detailing & Workshop",
    },
    {
      colHeader: "COLUNA DE OPINIÃO N.º 02",
      quotePt: "O novo website com tour virtual 3D e agendamento instantâneo mudou o nosso posicionamento no Porto. As reservas de sexta e sábado esgotam agora com dias de antecedência.",
      quoteEn: "The new website with 3D virtual tour and instant booking changed our positioning in Porto. Friday and Saturday reservations now fill up days in advance.",
      author: "Tobia's Bar",
      rolePt: "Gastronomia & Experiência",
      roleEn: "Gastronomy & Hospitality",
    },
    {
      colHeader: "COLUNA DE OPINIÃO N.º 03",
      quotePt: "Trabalhar com a Elion Studio provou que a inteligência artificial não serve para substituir a alma da empresa, mas para elevar a nossa história e autoridade de marca a patamares internacionais.",
      quoteEn: "Working with Elion Studio proved that artificial intelligence isn't meant to replace a company's soul, but to elevate our story and brand authority to international levels.",
      author: "Conselho Editorial",
      rolePt: "Imprensa & Publicação Digital",
      roleEn: "Press & Digital Publishing",
    },
  ];

  return (
    <section className="relative w-full bg-[#F4F3EE] text-[#0A0A0B] py-28 md:py-40 px-6 border-b border-black/10">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-[#C5A059]" />
          <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
            {t("CAPÍTULO VI — VOZES DE AUTORIDADE", "CHAPTER VI — VOICES OF AUTHORITY")}
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-[#0A0A0B] mb-16 max-w-xl">
          {t("Ensaios e depoimentos de quem vivencia os nossos resultados.", "Essays and testimonials from those who experience our results.")}
        </h2>

        {/* OPINION COLUMNS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative p-8 rounded-sm bg-white/90 border border-black/10 flex flex-col justify-between shadow-sm transition-all hover:border-[#C5A059]"
            >
              <div>
                <span className="font-sans text-[9px] font-bold uppercase tracking-[0.25em] text-[#C5A059] block mb-4 border-b border-black/5 pb-2">
                  {rev.colHeader}
                </span>

                <blockquote className="font-display italic text-base md:text-lg text-[#1C1A18] leading-relaxed mb-8">
                  "{t(rev.quotePt, rev.quoteEn)}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-black/10">
                <p className="font-display font-bold text-base text-[#0A0A0B]">
                  {rev.author}
                </p>
                <p className="font-sans text-xs text-[#5C5A54] mt-0.5 font-normal">
                  {t(rev.rolePt, rev.roleEn)}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
