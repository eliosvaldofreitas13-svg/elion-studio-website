'use client'

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Card } from '@/components/ui/card';
import { Shield, Sparkles, Clock, Users, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const { t } = useLanguage();

  const stats = [
    { num: "2024", labelPt: "Ano de fundação", labelEn: "Year founded" },
    { num: "100%", labelPt: "Projetos entregues com integridade", labelEn: "Projects delivered with integrity" },
    { num: "9+", labelPt: "Serviços especializados", labelEn: "Specialized services" },
    { num: "PT · EN", labelPt: "Idiomas de trabalho", labelEn: "Working languages" }
  ];

  const values = [
    {
      icon: <Shield size={24} className="text-brand-elion" />,
      titlePt: "Integridade",
      titleEn: "Integrity",
      descPt: "Dizemos o que fazemos e fazemos o que dizemos. Sem promessas vazias, sem resultados inflacionados. A confiança é construída com consistência ao longo do tempo.",
      descEn: "We say what we do and do what we say. No empty promises, no inflated results. Trust is built with consistency over time."
    },
    {
      icon: <Sparkles size={24} className="text-brand-elion" />,
      titlePt: "Excelência",
      titleEn: "Excellence",
      descPt: "Até ao último pixel, até ao último milissegundo de performance. Não aceitamos 'bom o suficiente' — porque o seu negócio merece mais do que a média.",
      descEn: "Down to the last pixel, down to the last millisecond of performance. We don't accept 'good enough' — because your business deserves more than average."
    },
    {
      icon: <Clock size={24} className="text-brand-elion" />,
      titlePt: "Longevidade",
      titleEn: "Longevity",
      descPt: "Construímos para durar. Cada decisão técnica considera o futuro — escalabilidade, manutenção, evolução. Sites e sistemas que crescem com o seu negócio.",
      descEn: "We build to last. Every technical decision considers the future — scalability, maintenance, evolution. Websites and systems that grow with your business."
    },
    {
      icon: <Users size={24} className="text-brand-elion" />,
      titlePt: "Parceria",
      titleEn: "Partnership",
      descPt: "Não somos fornecedores — somos parceiros. O seu crescimento é o nosso crescimento. Por isso, investimos tempo em entender o seu negócio antes de escrever uma linha de código.",
      descEn: "We are not vendors — we are partners. Your growth is our growth. That's why we invest time understanding your business before writing a single line of code."
    }
  ];

  const differentials = [
    {
      num: "01",
      titlePt: "Design e Tecnologia sob o mesmo teto",
      titleEn: "Design and Technology under the same roof",
      descPt: "Não precisamos de intermediários. O design, o desenvolvimento e a automação são feitos pela mesma equipa, garantindo coerência e agilidade em todo o processo.",
      descEn: "We don't need intermediaries. Design, development, and automation are done by the same team, ensuring consistency and agility throughout the process."
    },
    {
      num: "02",
      titlePt: "Foco em resultados mensuráveis",
      titleEn: "Focus on measurable results",
      descPt: "Cada projeto tem objetivos claros. Taxa de conversão, horas poupadas por automação, posicionamento em SEO — trabalhamos com métricas reais, não promessas vagas.",
      descEn: "Every project has clear objectives. Conversion rate, hours saved through automation, SEO rankings — we work with real metrics, not vague promises."
    },
    {
      num: "03",
      titlePt: "Comunicação direta e transparente",
      titleEn: "Direct and transparent communication",
      descPt: "Atualizações regulares, prazos cumpridos, sem surpresas no orçamento. A clareza de comunicação é tão importante para nós quanto a qualidade técnica do trabalho.",
      descEn: "Regular updates, deadlines met, no budget surprises. Communication clarity is as important to us as the technical quality of the work."
    },
    {
      num: "04",
      titlePt: "Suporte contínuo pós-entrega",
      titleEn: "Continuous post-delivery support",
      descPt: "O nosso trabalho não termina na entrega. Oferecemos planos de manutenção mensal para garantir que o seu sistema funciona sempre sem interrupções, com updates de segurança e correção de bugs prioritária.",
      descEn: "Our work doesn't end at delivery. We offer monthly maintenance plans to ensure your system always runs without interruptions, with security updates and priority bug fixing."
    },
    {
      num: "05",
      titlePt: "Abordagem estratégica, não só executiva",
      titleEn: "Strategic approach, not just execution",
      descPt: "Antes de construir, pensamos. Analisamos o mercado, os concorrentes, o perfil do cliente. O resultado é uma solução digital que não apenas existe — mas que serve um propósito claro no seu negócio.",
      descEn: "Before building, we think. We analyze the market, competitors, and customer profile. The result is a digital solution that doesn't just exist — but serves a clear purpose in your business."
    }
  ];

  return (
    <div className="relative min-h-screen w-full bg-bg-dark text-text-light -mt-20 pt-20">
    <div className="relative w-full py-16 px-6 md:px-10 max-w-[1200px] mx-auto text-left">
      {/* Page Hero */}
      <div className="flex flex-col gap-4 mb-16 pt-10">
        <div className="text-xs font-sans font-semibold tracking-widest uppercase text-brand-elion">
          {t("Quem Somos", "Who We Are")}
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-text-light">
          {t("Construídos com ", "Built with ")}
          <span className="text-gradient">
            {t("propósito.", "purpose.")}
          </span>
        </h1>
        <p className="text-text-light/60 text-sm md:text-base font-sans max-w-2xl leading-relaxed">
          {t(
            "Somos um estúdio digital fundado em 2024 com uma missão simples: criar soluções que realmente funcionam para o seu negócio — não apenas que ficam bem numa apresentação.",
            "We are a digital studio founded in 2024 with a simple mission: to create solutions that actually work for your business — not just look good in a presentation."
          )}
        </p>
      </div>

      {/* Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        <div className="lg:col-span-7 flex flex-col gap-5 text-sm md:text-base text-text-light/65 leading-relaxed font-sans">
          <span className="text-xs font-bold tracking-widest uppercase text-brand-elion">
            {t("A Nossa História", "Our Story")}
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-text-light mb-2">
            {t("De uma inquietação à ação", "From restlessness to action")}
          </h2>
          <p>
            {t(
              "A Elion Estúdio nasceu de uma pergunta simples: porque é que tantas empresas têm sites bonitos que não trazem resultados? Vimos demasiados negócios a investir em presença digital sem estratégia — e decidimos mudar isso.",
              "Elion Studio was born from a simple question: why do so many companies have beautiful websites that bring no results? We saw too many businesses investing in digital presence without strategy — and we decided to change that."
            )}
          </p>
          <p>
            {t(
              "Fundada em Trofa, Portugal, em 2024, a Elion combina design de alto nível com automação inteligente. O nosso foco não é impressionar — é construir sistemas que duram e que crescem com o seu negócio.",
              "Founded in Trofa, Portugal, in 2024, Elion combines high-level design with intelligent automation. Our focus is not to impress — it is to build systems that last and grow with your business."
            )}
          </p>
          <p>
            {t(
              "Trabalhamos com empresas de todos os tamanhos — de profissionais individuais a negócios locais — que querem levar a sua presença digital a sério. Cada projeto começa com uma conversa honesta sobre o que realmente está em jogo.",
              "We work with businesses of all sizes — from solo professionals to local businesses — who want to take their digital presence seriously. Every project starts with an honest conversation about what is truly at stake."
            )}
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4 w-full">
          {stats.map((st, idx) => (
            <Card key={idx} className="p-6 flex flex-col gap-2 justify-center">
              <span className="text-2xl md:text-3xl font-display font-extrabold text-gradient">
                {st.num}
              </span>
              <span className="text-text-light/55 text-xs font-semibold leading-normal">
                {t(st.labelPt, st.labelEn)}
              </span>
            </Card>
          ))}
        </div>
      </section>

      {/* Mission and Values */}
      <section className="py-16 border-t border-border-light mb-20">
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-xs font-bold tracking-widest uppercase text-brand-elion">
            {t("Valores", "Values")}
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-text-light">
            {t("O que nos move todos os dias", "What drives us every day")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => (
            <Card key={idx} className="p-8 flex flex-col gap-4">
              <div className="h-11 w-11 bg-white/[0.04] border border-border-light rounded-xl flex items-center justify-center">
                {val.icon}
              </div>
              <h3 className="text-lg font-display font-bold text-text-light">
                {t(val.titlePt, val.titleEn)}
              </h3>
              <p className="text-text-light/60 text-xs font-sans leading-relaxed">
                {t(val.descPt, val.descEn)}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Differentials */}
      <section className="py-16 border-t border-border-light mb-20">
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-xs font-bold tracking-widest uppercase text-brand-elion">
            {t("Diferenciais", "Differentiators")}
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-text-light">
            {t("Porque escolher a Elion", "Why choose Elion")}
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {differentials.map((df, idx) => (
            <Card key={idx} className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
              <span className="text-3xl font-display font-extrabold text-text-light/15 leading-none flex-shrink-0 w-12">
                {df.num}
              </span>
              <div className="flex flex-col gap-2 text-left">
                <h3 className="text-base font-semibold text-text-light">
                  {t(df.titlePt, df.titleEn)}
                </h3>
                <p className="text-text-light/60 text-xs font-sans leading-relaxed">
                  {t(df.descPt, df.descEn)}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center border-t border-border-light max-w-2xl mx-auto flex flex-col gap-5 items-center">
        <p className="text-xs font-bold tracking-widest uppercase text-brand-elion">
          {t("Fale connosco", "Let's talk")}
        </p>
        <h2 className="text-3xl font-display font-bold text-text-light">
          {t("Pronto para trabalhar com quem ", "Ready to work with someone who ")}
          <span className="text-gradient">{t("realmente se importa?", "actually cares?")}</span>
        </h2>
        <p className="text-text-light/60 text-sm font-sans leading-relaxed">
          {t("Fale connosco. A primeira conversa é gratuita e sem compromisso.", "Get in touch. The first conversation is free and without commitment.")}
        </p>
        <button 
          onClick={() => {
            const popoverBtn = document.getElementById('open-contact-btn');
            if (popoverBtn) popoverBtn.click();
          }}
          className="cursor-pointer inline-flex items-center gap-2 justify-center font-sans text-xs font-bold tracking-widest uppercase text-text-light px-8 py-3.5 rounded-lg bg-gradient-to-r from-brand-elion to-brand-sec transition-all duration-300 hover:shadow-[0_4px_20px_rgba(37,99,235,0.3)]"
        >
          {t("Iniciar conversa", "Start conversation")}
          <ArrowRight size={14} />
        </button>
      </section>
    </div>
    </div>
  );
}
