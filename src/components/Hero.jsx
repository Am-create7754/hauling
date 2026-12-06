import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Phone, Pause, Play, MapPin } from 'lucide-react'
import { business } from '../data/businessData'
import { asset } from '../lib/asset'

/**
 * Hero video sources. Locally hosted, H.264 MP4, muted, no audio track.
 * Reel: graded edit of three Pexels clips (free license) — gravel loading,
 * excavator loading a dump truck, and an American dump truck unloading.
 */
const VIDEO = {
  mobile: { src: asset('/media/hero-mobile.mp4'), poster: asset('/media/hero-poster-mobile.jpg') },
  tablet: { src: asset('/media/hero-720.mp4'), poster: asset('/media/hero-poster.jpg') },
  desktop: { src: asset('/media/hero-1080.mp4'), poster: asset('/media/hero-poster.jpg') },
}

function pickVariant() {
  if (typeof window === 'undefined') return 'desktop'
  const w = window.innerWidth
  const portrait = window.matchMedia('(orientation: portrait)').matches
  if (w < 768 && portrait) return 'mobile'
  if (w < 1366) return 'tablet'
  return 'desktop'
}

const lines = ['The right equipment.', 'The right delivery.', 'Every time.']

export default function Hero() {
  const reduce = useReducedMotion()
  const videoRef = useRef(null)
  const sectionRef = useRef(null)
  const [variant] = useState(pickVariant)
  const [videoReady, setVideoReady] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [paused, setPaused] = useState(false)
  const [loadVideo, setLoadVideo] = useState(false)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  // Defer video network work until after first paint; skip for reduced motion / data saver.
  useEffect(() => {
    const saveData = navigator.connection?.saveData
    if (reduce || saveData) return
    const id = requestAnimationFrame(() => setTimeout(() => setLoadVideo(true), 150))
    return () => cancelAnimationFrame(id)
  }, [reduce])

  // Pause the video when the hero is off-screen to save CPU/battery.
  const userPaused = useRef(false)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause()
        else if (!userPaused.current) v.play().catch(() => {})
      },
      { threshold: 0.05 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [loadVideo, videoFailed])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
      setPaused(false)
    } else {
      userPaused.current = true
      v.pause()
      setPaused(true)
    }
  }

  const { src, poster } = VIDEO[variant]
  const showVideo = loadVideo && !videoFailed

  return (
    <section
      id="top"
      ref={sectionRef}
      className="bg-coal relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      aria-label="Introduction"
    >
      {/* Media layer */}
      <motion.div className="absolute inset-0 -z-10" style={reduce ? undefined : { scale: mediaScale }}>
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        {showVideo && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          />
        )}
        {/* Cinematic grade: base darkening, left-weighted gradient for type, heavy foot for the bottom bar */}
        <div className="absolute inset-0 bg-[#0d0f11]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0f11]/90 via-[#0d0f11]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f11] via-[#0d0f11]/20 to-[#0d0f11]/60" />
        <div className="noise absolute inset-0" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="container-x relative flex flex-1 flex-col justify-end pt-36 pb-10 md:pt-44 lg:pb-14"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          className="eyebrow text-bone/80"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span>
            <span className="hidden sm:inline">
              Your regional hauling partner <span className="text-amber">|</span>{' '}
            </span>
            Houston, TX<span className="sm:hidden"> · Regional hauling partner</span>
          </span>
        </motion.p>

        <h1
          className="display text-bone mt-6 text-[clamp(3.1rem,min(9.2vw,13.5vh),8.6rem)]"
          aria-label="The right equipment. The right delivery. Every time."
        >
          {lines.map((line, i) => (
            <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.04em] sm:whitespace-nowrap">
              <motion.span
                className={`block ${i === 2 ? 'text-amber' : ''}`}
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.35 + i * 0.12, ease: [0.2, 0.7, 0.1, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          <p className="text-bone/80 max-w-xl text-[1.05rem] leading-relaxed sm:text-lg lg:col-span-5">
            Reliable hauling and material transportation for construction sites, contractors and businesses across
            Greater Houston.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-7 lg:justify-end">
            <a href="#quote" className="btn btn-primary group">
              Request a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={business.phone.href} className="btn btn-outline backdrop-blur-[2px]">
              <Phone className="h-4 w-4" />
              Call for Dispatch
              <span className="text-bone/60 hidden font-medium tracking-[0.08em] sm:inline">{business.phone.display}</span>
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom rail */}
      <motion.div
        className="relative border-t border-white/12"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
      >
        <div className="container-x font-label text-bone/70 grid grid-cols-2 items-stretch text-[0.68rem] font-semibold tracking-[0.18em] uppercase md:grid-cols-12">
          <div className="col-span-2 flex items-center gap-3 py-4 md:col-span-5 md:py-5">
            <MapPin className="text-amber h-4 w-4 shrink-0" />
            Serving Greater Houston &amp; Surrounding Communities
          </div>
          <div className="hidden items-center gap-4 border-l border-white/12 pl-6 md:col-span-5 md:flex">
            {['Sand', 'Gravel', 'Crushed Stone', 'Topsoil', 'Millings'].map((m, i) => (
              <span key={m} className="flex items-center gap-4 whitespace-nowrap">
                {i > 0 && <span className="bg-bone/30 h-1 w-1" />}
                {m}
              </span>
            ))}
          </div>
          <div className="col-span-2 flex items-center justify-between gap-4 border-t border-white/12 py-3 md:col-span-2 md:justify-end md:border-t-0 md:border-l md:py-0 md:pl-6">
            <a href="#credentials" className="hover:text-bone flex items-center gap-3 transition-colors" aria-label="Scroll to content">
              <span className="relative block h-9 w-px overflow-hidden bg-white/20">
                <span className="bg-amber absolute inset-x-0 top-0 h-1/2 animate-[ir-scroll_1.8s_ease-in-out_infinite]" />
              </span>
              Scroll
            </a>
            {showVideo && (
              <button
                type="button"
                onClick={togglePlay}
                className="hover:border-bone hover:text-bone flex h-9 w-9 items-center justify-center border border-white/25 transition-colors"
                aria-label={paused ? 'Play background video' : 'Pause background video'}
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
