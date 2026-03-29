'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const testimonials = [
  {
    name: 'Rania Al-Farouqi',
    location: 'Dubai, UAE',
    rating: 5,
    room: 'The Haunting',
    text: 'I\'ve done escape rooms across 8 countries. Nothing — absolutely NOTHING — comes close to this. The live actor appeared from inside the wall. FROM INSIDE THE WALL. We all screamed so loud the manager knocked to check on us. 10/10, we\'re going back for The Asylum next month.',
    avatar: 'R',
  },
  {
    name: 'James Whitfield',
    location: 'London, UK (Tourist)',
    rating: 5,
    room: 'The Abyss',
    text: 'Visited Dubai for work, a colleague dared me to try this place. I consider myself fairly brave — I\'m not anymore. The production quality is on another level. The sound design alone would terrify you. We escaped with 4 minutes to spare and immediately booked The Haunting for the next night.',
    avatar: 'J',
  },
  {
    name: 'Tariq Hassan',
    location: 'Abu Dhabi, UAE',
    rating: 5,
    room: 'The Asylum',
    text: 'Our corporate team did The Asylum for a team-building event. Honestly the most fun we\'ve ever had at a work event. People who never talk to each other were screaming each other\'s names and working together. The psychological pressure in that room does something to you. Unforgettable.',
    avatar: 'T',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8B0000]/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#8B0000] text-sm tracking-[0.4em] uppercase mb-4">Survivor Reports</p>
          <h2 className="font-cinzel text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-6">
            They Made It Out
          </h2>
          <div className="w-16 h-0.5 bg-[#8B0000] mx-auto mb-4" />
          <p className="text-[#C0C0C0]/50 text-sm tracking-widest">Some of them, anyway.</p>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.15 }}
              className="p-6 border border-[#8B0000]/20 bg-[#0A0A0A] hover:border-[#8B0000]/50 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-[#FF0000] text-sm">★</span>
                ))}
              </div>

              {/* Room tag */}
              <div className="inline-block px-2 py-0.5 bg-[#8B0000]/20 border border-[#8B0000]/30 text-[#8B0000] text-xs tracking-widest uppercase mb-4">
                {testimonial.room}
              </div>

              {/* Quote marks */}
              <p className="text-[#8B0000]/40 text-4xl font-serif leading-none mb-2">&ldquo;</p>

              <p className="text-[#C0C0C0]/80 text-sm leading-relaxed mb-6 italic">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-[#8B0000]/20 pt-4">
                <div className="w-10 h-10 rounded-full bg-[#8B0000]/20 border border-[#8B0000]/40 flex items-center justify-center font-cinzel font-bold text-[#8B0000]">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-[#C0C0C0]/40 text-xs">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-[#C0C0C0]/40 text-sm tracking-wider">
            ⭐ 4.9 average rating · 500+ reviews · Dubai&apos;s #1 Horror Escape Room
          </p>
        </motion.div>
      </div>
    </section>
  )
}
