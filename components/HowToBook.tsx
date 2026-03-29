'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Choose Your Room',
    description: 'Browse our three chambers of horror. Each offers a unique nightmare — pick the one that speaks to your darkest fears.',
    action: 'View Rooms',
    href: '#rooms',
  },
  {
    number: '02',
    title: 'Book Online',
    description: 'Contact us via WhatsApp or our booking form. Select your date, time, and group size. Payment confirmed on booking.',
    action: 'Book Now',
    href: '#book',
  },
  {
    number: '03',
    title: 'Face Your Fear',
    description: 'Arrive 15 minutes early. Sign the waiver. Meet your Game Master. Step inside. 60 minutes later — if you make it — you\'ll never be the same.',
    action: 'Get Directions',
    href: '#map',
  },
]

export default function HowToBook() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="how-to-book" className="py-24 px-6 bg-[#080808] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8B0000]/40 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#8B0000] text-sm tracking-[0.4em] uppercase mb-4">The Process</p>
          <h2 className="font-cinzel text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-6">
            How To Book
          </h2>
          <div className="w-16 h-0.5 bg-[#8B0000] mx-auto" />
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-[#8B0000]/40 to-transparent z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.2 }}
              className="relative text-center group"
            >
              {/* Number */}
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 border-2 border-[#8B0000]/50 group-hover:border-[#8B0000] flex items-center justify-center transition-all duration-500 relative z-10 bg-[#080808]">
                  <span className="font-cinzel text-3xl font-black text-[#8B0000] group-hover:text-[#FF0000] transition-colors duration-300">
                    {step.number}
                  </span>
                </div>
                {/* Glow on hover */}
                <div className="absolute inset-0 bg-[#8B0000]/0 group-hover:bg-[#8B0000]/10 transition-all duration-500 blur-lg" />
              </div>

              <h3 className="font-cinzel text-xl font-bold text-white tracking-widest uppercase mb-3 group-hover:text-[#FF0000] transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-[#C0C0C0]/60 text-sm leading-relaxed mb-6 max-w-xs mx-auto">
                {step.description}
              </p>
              <a
                href={step.href}
                className="text-[#8B0000] text-xs tracking-widest uppercase border-b border-[#8B0000]/30 hover:border-[#FF0000] hover:text-[#FF0000] transition-all duration-300 pb-0.5"
              >
                {step.action} →
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="https://wa.me/971550000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 bg-[#8B0000] text-white font-cinzel font-bold tracking-[0.2em] uppercase hover:bg-[#FF0000] transition-all duration-300"
          >
            Book via WhatsApp
          </a>
          <p className="text-[#C0C0C0]/40 text-xs mt-4 tracking-wider">
            Instant confirmation · Groups welcome · Private events available
          </p>
        </motion.div>
      </div>
    </section>
  )
}
