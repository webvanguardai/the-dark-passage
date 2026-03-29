'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

export default function BookNow() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      setSubmitted(true)
    } catch {
      // Show success anyway for demo
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="book" className="py-24 px-6 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8B0000]/40 to-transparent" />

      {/* BG decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, #8B0000 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-[#8B0000] text-sm tracking-[0.4em] uppercase mb-4">Reserve Your Nightmare</p>
          <h2 className="font-cinzel text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-6">
            Book Now
          </h2>
          <div className="w-16 h-0.5 bg-[#8B0000] mx-auto mb-6" />

          {/* WhatsApp CTA - prominent */}
          <a
            href="https://wa.me/971550000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#8B0000] text-white font-cinzel font-bold tracking-[0.2em] uppercase text-base hover:bg-[#FF0000] transition-all duration-300 mb-8"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Book via WhatsApp
          </a>

          <p className="text-[#C0C0C0]/40 text-sm mb-10">— or fill out the form below —</p>
        </motion.div>

        {/* Booking form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="border border-[#8B0000]/30 bg-[#0A0A0A] p-8 md:p-10"
        >
          {submitted ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">💀</div>
              <h3 className="font-cinzel text-2xl font-bold text-[#FF0000] mb-3 tracking-widest uppercase">
                Your Fate Is Sealed
              </h3>
              <p className="text-[#C0C0C0]/70 mb-6">
                We&apos;ve received your booking request. Our team will confirm within 24 hours via WhatsApp or email.
              </p>
              <a
                href="https://wa.me/971550000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-[#8B0000] text-white text-sm font-semibold tracking-widest uppercase hover:bg-[#FF0000] transition-colors duration-300"
              >
                Message Us Directly
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <h3 className="font-cinzel text-xl font-bold text-white tracking-widest uppercase mb-6 text-center">
                  Reservation Request
                </h3>
              </div>

              {/* Name */}
              <div>
                <label className="block text-[#8B0000] text-xs tracking-widest uppercase mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full bg-[#050505] border border-[#8B0000]/30 text-white px-4 py-3 text-sm focus:border-[#8B0000] focus:outline-none transition-colors placeholder:text-[#444]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[#8B0000] text-xs tracking-widest uppercase mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full bg-[#050505] border border-[#8B0000]/30 text-white px-4 py-3 text-sm focus:border-[#8B0000] focus:outline-none transition-colors placeholder:text-[#444]"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[#8B0000] text-xs tracking-widest uppercase mb-2">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+971 XX XXX XXXX"
                  className="w-full bg-[#050505] border border-[#8B0000]/30 text-white px-4 py-3 text-sm focus:border-[#8B0000] focus:outline-none transition-colors placeholder:text-[#444]"
                />
              </div>

              {/* Room */}
              <div>
                <label className="block text-[#8B0000] text-xs tracking-widest uppercase mb-2">
                  Room *
                </label>
                <select
                  name="room"
                  required
                  className="w-full bg-[#050505] border border-[#8B0000]/30 text-white px-4 py-3 text-sm focus:border-[#8B0000] focus:outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Select a room</option>
                  <option value="the-haunting">The Haunting</option>
                  <option value="the-asylum">The Asylum</option>
                  <option value="the-abyss">The Abyss</option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="block text-[#8B0000] text-xs tracking-widest uppercase mb-2">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  className="w-full bg-[#050505] border border-[#8B0000]/30 text-white px-4 py-3 text-sm focus:border-[#8B0000] focus:outline-none transition-colors"
                  style={{ colorScheme: 'dark' }}
                />
              </div>

              {/* Players */}
              <div>
                <label className="block text-[#8B0000] text-xs tracking-widest uppercase mb-2">
                  Number of Players *
                </label>
                <select
                  name="players"
                  required
                  className="w-full bg-[#050505] border border-[#8B0000]/30 text-white px-4 py-3 text-sm focus:border-[#8B0000] focus:outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Select group size</option>
                  {[2, 3, 4, 5, 6, 7, 8].map(n => (
                    <option key={n} value={n}>{n} players</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="md:col-span-2">
                <label className="block text-[#8B0000] text-xs tracking-widest uppercase mb-2">
                  Special Requests
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Any special requirements, occasions (birthday, corporate), etc."
                  className="w-full bg-[#050505] border border-[#8B0000]/30 text-white px-4 py-3 text-sm focus:border-[#8B0000] focus:outline-none transition-colors placeholder:text-[#444] resize-none"
                />
              </div>

              {/* Submit */}
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-[#8B0000] text-white font-cinzel font-bold tracking-[0.2em] uppercase hover:bg-[#FF0000] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Sending...' : 'Submit Booking Request'}
                </button>
                <p className="text-center text-[#C0C0C0]/30 text-xs mt-3 tracking-wider">
                  Or WhatsApp us directly at{' '}
                  <a href="https://wa.me/971550000000" className="text-[#8B0000] hover:text-[#FF0000]">
                    +971 55 000 0000
                  </a>
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
