'use client'

import React, { useRef, useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Cpu, Layers, Zap } from 'lucide-react'

interface KineticBeastProps {
  onStartProject: () => void
}

export function KineticBeastHero({ onStartProject }: KineticBeastProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Mouse 3D Tilt Values
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 150 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    const normX = (e.clientX - rect.left) / width - 0.5
    const normY = (e.clientY - rect.top) / height - 0.5

    mouseX.set(normX)
    mouseY.set(normY)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[90vh] w-full overflow-hidden bg-[#0A0907] py-24 md:py-36 text-white flex flex-col justify-center items-center perspective-1000"
    >
      {/* AMBIENT GLOW MESH BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#1447e633,transparent_60%)] blur-3xl opacity-70" />
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-indigo-600/20 blur-[120px]" />

      {/* FLOATING GLASS BADGE */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-400 backdrop-blur-md shadow-2xl"
      >
        <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
        <span>Artesanato Digital & Agentes IA</span>
      </motion.div>

      {/* 3D PERSPECTIVE CONTAINER */}
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative z-10 w-full max-w-6xl px-6 text-center transition-transform duration-200 ease-out"
      >
        {/* ULTRA-WIDE 2-LINE KINETIC TYPOGRAPHY */}
        <h1 className="font-display w-full font-black uppercase tracking-tight text-white/95 text-[clamp(2.8rem,5.8vw,6.2rem)] leading-[0.95] mb-8">
          Transformamos <span className="inline-block w-20 md:w-28 h-9 md:h-12 rounded-full align-middle overflow-hidden mx-1.5 border border-white/20 shadow-2xl scale-100 hover:scale-110 transition-transform duration-500 bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/future-tech/400/200')` }}></span> marcas em
          <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-200 to-amber-200 bg-clip-text text-transparent"> Potências Digitais</span> com IA.
        </h1>

        {/* SUBTITLE & AIDA DESCRIPTION */}
        <p className="mx-auto max-w-3xl text-lg md:text-xl font-light text-white/70 leading-relaxed mb-12">
          Arquitetura web de alta performance, agentes de Inteligência Artificial para atendimento 24/7 e automações n8n que escalam o seu negócio na Trofa e no mundo.
        </p>

        {/* HIGH-CONTRAST DUAL CTAS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={onStartProject}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-blue-600 px-8 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-500/25 hover:scale-105 active:scale-95"
          >
            <span>Iniciar Projeto Agora</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a
            href="http://localhost:8080"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white/90 backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:scale-105"
          >
            <span>Abrir ELION CRM</span>
            <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] text-blue-300 font-bold uppercase">Novo</span>
          </a>
        </div>
      </motion.div>

      {/* GAPLESS BENTO HIGHLIGHT CARDS */}
      <div className="mt-20 w-full max-w-6xl px-6 grid grid-cols-1 md:grid-cols-3 gap-6 grid-flow-dense">
        {/* CARD 1 */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md transition-all duration-500 hover:border-blue-500/50 hover:bg-white/[0.06]"
        >
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
            <Cpu className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Agentes de IA Nativa</h3>
          <p className="text-sm text-white/60 leading-relaxed">
            Atendimento automatizado no WhatsApp, qualificação de leads e agendamentos integrados 24 horas por dia.
          </p>
        </motion.div>

        {/* CARD 2 */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md transition-all duration-500 hover:border-indigo-500/50 hover:bg-white/[0.06]"
        >
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400">
            <Layers className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Engenharia Next.js 16</h3>
          <p className="text-sm text-white/60 leading-relaxed">
            Aplicações ultrarrápidas, SEO técnico de topo e animações fluidas a 60 FPS sem latência.
          </p>
        </motion.div>

        {/* CARD 3 */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md transition-all duration-500 hover:border-amber-500/50 hover:bg-white/[0.06]"
        >
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-600/20 text-amber-400">
            <Zap className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Automações n8n & CRM</h3>
          <p className="text-sm text-white/60 leading-relaxed">
            Conexão total de faturas, bases de dados e sincronização direta com o Google Workspace.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
