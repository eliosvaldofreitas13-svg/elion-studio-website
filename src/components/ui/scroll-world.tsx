'use client'

import React, { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useReducedMotion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Loader2 } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

interface ScrollWorldProps {
  onStartProject: () => void
}

export function ScrollWorld({ onStartProject }: ScrollWorldProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const video1Ref = useRef<HTMLVideoElement>(null)
  const video2Ref = useRef<HTMLVideoElement>(null)
  const video3Ref = useRef<HTMLVideoElement>(null)
  const prefersReduced = useReducedMotion()
  const { t } = useLanguage()

  const [loading, setLoading] = useState(true)
  const [videoUrls, setVideoUrls] = useState<string[]>([])
  const [activeSegment, setActiveSegment] = useState(0)

  // Pre-load videos as blobs to ensure zero-lag scrolling
  useEffect(() => {
    const urls = [
      '/hero-novo.mp4',
      '/novo-video-1.mp4',
      '/novo-video-2.mp4'
    ]

    let active = true

    Promise.all(
      urls.map(url =>
        fetch(url)
          .then(res => {
            if (!res.ok) throw new Error(`Failed to load ${url}`)
            return res.blob()
          })
          .then(blob => URL.createObjectURL(blob))
      )
    )
      .then(objectUrls => {
        if (active) {
          setVideoUrls(objectUrls)
          setLoading(false)
        }
      })
      .catch(err => {
        console.error('Failed to pre-fetch video blobs. Falling back to direct paths.', err)
        if (active) {
          setVideoUrls(urls)
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Synchronize layout position on mount and on scroll
  useEffect(() => {
    if (loading) return

    const syncWithScroll = (p: number) => {
      let activeIdx = 0
      if (p < 0.33) {
        activeIdx = 0
      } else if (p < 0.66) {
        activeIdx = 1
      } else {
        activeIdx = 2
      }
      
      setActiveSegment(activeIdx)

      // Sync video playheads directly to prevent React state update latency
      if (video1Ref.current && video1Ref.current.duration) {
        const localP = Math.max(0, Math.min(1, p / 0.33))
        video1Ref.current.currentTime = localP * video1Ref.current.duration
      }
      if (video2Ref.current && video2Ref.current.duration) {
        const localP = Math.max(0, Math.min(1, (p - 0.33) / 0.33))
        video2Ref.current.currentTime = localP * video2Ref.current.duration
      }
      if (video3Ref.current && video3Ref.current.duration) {
        const localP = Math.max(0, Math.min(1, (p - 0.66) / 0.34))
        video3Ref.current.currentTime = localP * video3Ref.current.duration
      }
    }

    // Run once on load/mount
    syncWithScroll(scrollYProgress.get())

    // Listen for changes
    const unsubscribe = scrollYProgress.onChange(syncWithScroll)
    return () => unsubscribe()
  }, [scrollYProgress, loading])

  // Jump to specific segment center
  const jumpToSegment = (idx: number) => {
    if (!containerRef.current) return
    const container = containerRef.current
    const rect = container.getBoundingClientRect()
    const scrollTop = window.scrollY || document.documentElement.scrollTop
    const startY = rect.top + scrollTop
    const sectionHeight = rect.height / 3

    window.scrollTo({
      top: startY + (idx * sectionHeight) + (sectionHeight * 0.4),
      behavior: 'smooth'
    })
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#0A0907]"
      style={{ height: prefersReduced ? 'auto' : '300vh' }}
    >
      {/* Sticky viewport wrapper */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0A0907] select-none">
        
        {/* Loading State */}
        {loading && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0907]">
            <Loader2 className="h-10 w-10 animate-spin text-gold mb-4" />
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-cream/40">
              {t("Ajustando tecidos digitais...", "Adjusting digital fabrics...")}
            </span>
          </div>
        )}

        {/* Video Canvas Layer */}
        {!prefersReduced && !loading && videoUrls.length >= 3 && (
          <div className="absolute inset-0 z-0 h-full w-full">
            {/* Video 1 */}
            <video
              ref={video1Ref}
              src={videoUrls[0]}
              muted
              playsInline
              preload="auto"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                activeSegment === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            />
            {/* Video 2 */}
            <video
              ref={video2Ref}
              src={videoUrls[1]}
              muted
              playsInline
              preload="auto"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                activeSegment === 1 ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            />
            {/* Video 3 */}
            <video
              ref={video3Ref}
              src={videoUrls[2]}
              muted
              playsInline
              preload="auto"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                activeSegment === 2 ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            />
          </div>
        )}

        {/* Dark overlay with linear horizontal gradient to guarantee text readability on the left */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-ink via-ink/80 md:via-ink/65 to-transparent pointer-events-none" />
        {/* Subtle vertical vignette */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-ink/30 via-transparent to-ink/90 pointer-events-none" />

        {/* Content Overlay Layer */}
        <div className="absolute inset-0 z-20 flex items-center px-8 md:px-16 lg:px-28 pointer-events-none">
          <div className="relative w-full max-w-[1100px] h-full flex items-center">
            
            <AnimatePresence mode="wait">
              {/* Section 1 copy */}
              {activeSegment === 0 && (
                <motion.article
                  key="scene-1"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute left-0 max-w-lg flex flex-col items-start text-left pointer-events-auto"
                >
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold mb-6">
                    {t("I / Alfaiataria Digital", "I / Digital Tailoring")}
                  </span>
                  <h1
                    className="font-display font-bold text-cream mb-8 leading-[1.05]"
                    style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)' }}
                  >
                    Não fazemos sites.<br />
                    Costuramos <em className="not-italic text-gold">identidades.</em>
                  </h1>
                  <p
                    className="font-sans text-cream/60 mb-10 leading-relaxed"
                    style={{ fontSize: 'clamp(0.95rem, 1.2vw, 1.15rem)' }}
                  >
                    {t(
                      "Alfaiataria digital de elite. Combinamos engenharia de software sob medida com design que respira a história do seu negócio.",
                      "Elite digital tailoring. We combine custom software engineering with design that breathes your business's history."
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {['Next.js', 'Design Editorial', '3D Interativo'].map(tag => (
                      <span key={tag} className="font-sans text-[9px] uppercase tracking-wider px-3 py-1 bg-cream/5 border border-cream/10 rounded-sm text-cream/40">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => jumpToSegment(1)}
                    className="cursor-pointer inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-cream/40 hover:text-cream/80 transition-colors"
                  >
                    {t("Role para explorar", "Scroll to explore")} ↓
                  </button>
                </motion.article>
              )}

              {/* Section 2 copy */}
              {activeSegment === 1 && (
                <motion.article
                  key="scene-2"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute left-0 max-w-lg flex flex-col items-start text-left pointer-events-auto"
                >
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold mb-6">
                    {t("II / O Manifesto", "II / The Manifesto")}
                  </span>
                  <h2
                    className="font-display font-bold text-cream mb-8 leading-[1.05]"
                    style={{ fontSize: 'clamp(2.3rem, 5vw, 4.8rem)' }}
                  >
                    Na era dos templates genéricos, costuramos <em className="not-italic text-gold">à mão.</em>
                  </h2>
                  <p
                    className="font-sans text-cream/60 mb-10 leading-relaxed"
                    style={{ fontSize: 'clamp(0.95rem, 1.2vw, 1.15rem)' }}
                  >
                    {t(
                      "Acreditamos que o website da sua empresa deve ter o mesmo rigor, presença e detalhe que um fato sob medida. Não construímos layouts frios; estruturamos código limpo onde cada fluxo serve a sua história.",
                      "We believe your company's website should have the same rigor, presence, and detail as a bespoke suit. We do not build cold layouts; we structure clean code where every flow serves your story."
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {['Automações n8n', 'Agentes de IA', 'Código Puro'].map(tag => (
                      <span key={tag} className="font-sans text-[9px] uppercase tracking-wider px-3 py-1 bg-cream/5 border border-cream/10 rounded-sm text-cream/40">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => jumpToSegment(2)}
                    className="cursor-pointer inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-cream/40 hover:text-cream/80 transition-colors"
                  >
                    {t("Continuar", "Continue")} ↓
                  </button>
                </motion.article>
              )}

              {/* Section 3 copy */}
              {activeSegment === 2 && (
                <motion.article
                  key="scene-3"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute left-0 max-w-lg flex flex-col items-start text-left pointer-events-auto"
                >
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold mb-6">
                    {t("III / Caimento Perfeito", "III / Perfect Fit")}
                  </span>
                  <h2
                    className="font-display font-bold text-cream mb-8 leading-[1.05]"
                    style={{ fontSize: 'clamp(2.3rem, 5vw, 4.8rem)' }}
                  >
                    O design atrai.<br />
                    A engenharia <em className="not-italic text-gold">liberta.</em>
                  </h2>
                  <p
                    className="font-sans text-cream/60 mb-10 leading-relaxed"
                    style={{ fontSize: 'clamp(0.95rem, 1.2vw, 1.15rem)' }}
                  >
                    {t(
                      "Desenvolvemos a infraestrutura digital invisível que organiza as suas leads e otimiza as suas operações, libertando o seu tempo para o que realmente importa.",
                      "We develop the invisible digital infrastructure that organizes your leads and optimizes your operations, freeing your time for what really matters."
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-10">
                    {['Otimização de ROI', 'Triagem Ativa', 'WhatsApp CRM'].map(tag => (
                      <span key={tag} className="font-sans text-[9px] uppercase tracking-wider px-3 py-1 bg-cream/5 border border-cream/10 rounded-sm text-cream/40">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={onStartProject}
                    className="cursor-pointer inline-flex items-center gap-3 font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-ink bg-gold px-10 py-5 rounded-sm transition-all duration-400 hover:bg-gold-light hover:shadow-[0_12px_60px_rgba(201,165,90,0.4)]"
                    style={{ color: '#0A0907' }}
                  >
                    {t("Iniciar Projeto", "Start Project")}
                    <ArrowRight size={14} />
                  </button>
                </motion.article>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* Floating Scroll Indicators (Dots) on the Right */}
        <div className="absolute right-8 md:right-16 lg:right-28 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-6 items-center">
          <div className="absolute top-4 bottom-4 w-px bg-cream/10 pointer-events-none" />
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              onClick={() => jumpToSegment(idx)}
              className="group relative cursor-pointer flex h-8 w-8 items-center justify-center rounded-full bg-transparent border-0 focus:outline-none"
              aria-label={`Jump to scene ${idx + 1}`}
            >
              <span className="sr-only">Scene {idx + 1}</span>
              <div
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  activeSegment === idx
                    ? 'bg-gold scale-125 shadow-[0_0_12px_rgba(201,165,90,0.6)]'
                    : 'bg-cream/20 group-hover:bg-cream/50'
                }`}
              />
              <span
                className="absolute right-10 top-1/2 -translate-y-1/2 font-sans text-[10px] font-bold uppercase tracking-wider text-cream bg-ink/95 border border-cream/10 px-3 py-1 rounded-sm opacity-0 pointer-events-none transition-all duration-300 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              >
                {idx === 0 ? t("Alfaiataria", "Bespoke") : idx === 1 ? t("Manifesto", "Manifesto") : t("Eficiência", "Efficiency")}
              </span>
            </button>
          ))}
        </div>

      </div>
    </div>
  )
}
