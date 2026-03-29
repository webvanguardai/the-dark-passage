'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function MapSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="map" className="py-24 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-[#8B0000] text-sm tracking-[0.4em] uppercase mb-4">Find Us</p>
          <h2 className="font-cinzel text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-6">
            Location
          </h2>
          <div className="w-16 h-0.5 bg-[#8B0000] mx-auto mb-6" />
          <p className="text-[#C0C0C0]/70 text-base">
            JBR — Jumeirah Beach Residence, Dubai, UAE
          </p>
        </motion.div>

        {/* Map embed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative border border-[#8B0000]/20 overflow-hidden"
          style={{ filter: 'grayscale(80%) brightness(0.7) contrast(1.2)' }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.7!2d55.1330!3d25.0773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b4b4b4b4b4b%3A0x0!2sJumeirah+Beach+Residence+%28JBR%29%2C+Dubai!5e0!3m2!1sen!2sae!4v1"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Dark Passage location - JBR Dubai"
          />
        </motion.div>

        {/* Location details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
        >
          {[
            { icon: '📍', label: 'Address', value: 'JBR Walk, Jumeirah Beach Residence, Dubai, UAE' },
            { icon: '🕐', label: 'Hours', value: 'Mon–Thu 2PM–11PM · Fri–Sun 12PM–12AM' },
            { icon: '🚇', label: 'Transit', value: 'DMCC Metro Station (5 min walk) · Free parking available' },
          ].map((detail) => (
            <div key={detail.label} className="text-center p-4 border border-[#8B0000]/10 bg-[#0A0A0A]">
              <div className="text-2xl mb-2">{detail.icon}</div>
              <p className="text-[#8B0000] text-xs tracking-widest uppercase mb-1">{detail.label}</p>
              <p className="text-[#C0C0C0]/70 text-sm">{detail.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
