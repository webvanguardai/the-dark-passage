'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&q=80"
          alt="Dark horror corridor - The Dark Passage escape room Dubai"
          fill
          className="object-cover object-center opacity-40"
          priority
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/50 via-transparent to-[#050505]/50" />
      </div>

      {/* Fog layers */}
      <div className="absolute bottom-0 left-0 right-0 h-64 z-10 pointer-events-none overflow-hidden">
        <div
          className="fog-layer absolute bottom-0 left-0 right-0 h-48 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 30% 100%, rgba(139,0,0,0.3) 0%, transparent 60%), radial-gradient(ellipse at 70% 100%, rgba(20,20,20,0.5) 0%, transparent 60%)',
            filter: 'blur(20px)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="text-[#8B0000] text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-medium"
        >
          Dubai&apos;s Most Terrifying Experience
        </motion.p>

        {/* Main title with glitch effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6"
        >
          <h1
            className="glitch-container flicker font-cinzel text-5xl md:text-7xl lg:text-8xl font-black tracking-widest text-white leading-none"
            data-text="THE DARK PASSAGE"
          >
            THE DARK PASSAGE
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-cinzel text-xl md:text-3xl text-[#C0C0C0] mb-4 tracking-widest"
        >
          Will You Make It Out Alive?
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.3 }}
          className="w-24 h-0.5 bg-[#8B0000] mx-auto mb-8"
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-[#C0C0C0]/80 text-base md:text-lg mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          60 minutes. 3 rooms of pure horror. Live actors. Cinematic fear.
          Located at JBR, Dubai — where nightmares become reality.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/971550000000"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-10 py-4 bg-[#8B0000] text-white font-cinzel font-bold tracking-[0.2em] uppercase text-sm md:text-base hover:bg-[#FF0000] transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Book Your Fate</span>
            <div className="absolute inset-0 bg-[#FF0000] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </a>
          <a
            href="#rooms"
            className="px-10 py-4 border border-[#8B0000]/60 text-[#C0C0C0] font-cinzel tracking-[0.2em] uppercase text-sm md:text-base hover:border-[#FF0000] hover:text-white transition-all duration-300"
          >
            Explore Rooms
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-1 text-[#8B0000]/60">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-0.5 h-8 bg-gradient-to-b from-[#8B0000]/60 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
