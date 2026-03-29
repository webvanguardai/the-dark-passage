'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const features = [
  {
    icon: '🎭',
    title: 'Live Actors',
    description: 'Professional horror actors trained in immersive theatre will stalk your every move. They\'re watching. They\'re waiting. They\'re real.',
  },
  {
    icon: '🧩',
    title: 'Mind-Bending Puzzles',
    description: 'Over 30 interlocking puzzles per room — logical, physical, and psychological. Solving them is the only way out. Failing means staying.',
  },
  {
    icon: '⚡',
    title: 'Special Effects',
    description: 'Fog machines, strobe lighting, spatial audio, temperature changes, hidden passages. Every sense will be weaponized against you.',
  },
  {
    icon: '🎮',
    title: 'Game Master',
    description: 'Your Game Master monitors every room in real-time. Tips available — at a cost. The clock doesn\'t stop. Neither do they.',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      {/* Atmospheric blood drip decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8B0000] to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#8B0000] text-sm tracking-[0.4em] uppercase mb-4">The Experience</p>
            <h2 className="font-cinzel text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-6 leading-tight">
              What Awaits<br />
              <span className="text-[#8B0000]">Inside</span>
            </h2>
            <div className="w-16 h-0.5 bg-[#8B0000] mb-6" />
            <p className="text-[#C0C0C0]/70 text-base leading-relaxed mb-8">
              The Dark Passage is not your average escape room. It is a full cinematic horror production — 
              designed, built, and operated with one goal: to terrify you completely, and give you the most 
              unforgettable 60 minutes of your life.
            </p>
            <a
              href="https://wa.me/971550000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-transparent border border-[#8B0000] text-[#8B0000] font-cinzel tracking-widest uppercase text-sm hover:bg-[#8B0000] hover:text-white transition-all duration-300"
            >
              Dare to Enter
            </a>
          </motion.div>

          {/* Right: Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className="p-6 border border-[#8B0000]/20 bg-[#0A0A0A] hover:border-[#8B0000]/60 transition-all duration-300 group"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-cinzel text-lg font-bold text-white mb-2 tracking-wider group-hover:text-[#FF0000] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-[#C0C0C0]/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
