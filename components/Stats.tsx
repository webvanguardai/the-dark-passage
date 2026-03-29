'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const stats = [
  { value: 3, label: 'Rooms', suffix: '', icon: '🚪' },
  { value: 60, label: 'Minutes', suffix: '', icon: '⏱' },
  { value: 8, label: 'Max Players', suffix: '', icon: '👥' },
  { value: 100, label: 'Terrifying', suffix: '%', icon: '💀' },
]

function CountUp({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <span>{count}{suffix}</span>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section className="py-20 bg-[#0A0A0A] border-y border-[#8B0000]/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #8B0000 0, #8B0000 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }} />
      </div>

      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center relative"
            >
              <div className="text-4xl mb-3 grayscale brightness-50">{stat.icon}</div>
              <div className="font-cinzel text-4xl md:text-5xl font-black text-[#FF0000] mb-2">
                <CountUp target={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <div className="text-[#C0C0C0]/60 text-sm tracking-[0.3em] uppercase font-medium">
                {stat.label}
              </div>
              {/* Separator (not after last) */}
              {index < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-[#8B0000]/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
