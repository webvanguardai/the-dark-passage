'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const rooms = [
  {
    id: 1,
    name: 'The Haunting',
    subtitle: 'Classic Horror',
    description: 'Something ancient dwells in these walls. An entity that has claimed every soul who entered. Your only hope: find the ritual before it finds you. If you hear the breathing — it\'s already too late.',
    difficulty: 4,
    price: 'AED 99–129',
    duration: '60 min',
    capacity: '2–8 players',
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&q=80',
    tag: 'Supernatural Horror',
    color: '#8B0000',
  },
  {
    id: 2,
    name: 'The Asylum',
    subtitle: 'Psychological Terror',
    description: 'Welcome to Ward 13. The patients are loose. The doctors have vanished. Your mind is the only weapon — but in here, you\'ll question everything you know. Sanity is optional. Survival is not.',
    difficulty: 5,
    price: 'AED 99–129',
    duration: '60 min',
    capacity: '2–8 players',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80',
    tag: 'Psychological',
    color: '#4A0000',
  },
  {
    id: 3,
    name: 'The Abyss',
    subtitle: 'Survival Horror',
    description: 'The facility is failing. The creature in the darkness has tasted blood. 60 minutes of oxygen left. 60 puzzles between you and the surface. The abyss stares back — will you blink first?',
    difficulty: 4,
    price: 'AED 99–129',
    duration: '60 min',
    capacity: '2–8 players',
    image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=800&q=80',
    tag: 'Survival',
    color: '#1A0000',
  },
]

function DifficultyStars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-lg ${star <= count ? 'text-[#FF0000]' : 'text-[#333]'}`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

function RoomCard({ room, index }: { room: typeof rooms[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="group relative overflow-hidden border border-[#8B0000]/20 hover:border-[#8B0000] transition-all duration-500 bg-[#0A0A0A]"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={room.image}
          alt={`${room.name} - horror escape room Dubai`}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-90"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Red overlay on hover */}
        <div className="absolute inset-0 bg-[#8B0000]/0 group-hover:bg-[#8B0000]/20 transition-all duration-500" />
        {/* Tag */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-[#8B0000] text-white text-xs tracking-widest uppercase font-semibold">
          {room.tag}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-2">
          <h3 className="font-cinzel text-2xl font-bold text-white tracking-widest uppercase mb-1 group-hover:text-[#FF0000] transition-colors duration-300">
            {room.name}
          </h3>
          <p className="text-[#8B0000] text-xs tracking-widest uppercase">{room.subtitle}</p>
        </div>

        <DifficultyStars count={room.difficulty} />

        <p className="text-[#C0C0C0]/70 text-sm leading-relaxed mt-4 mb-6">
          {room.description}
        </p>

        {/* Details grid */}
        <div className="grid grid-cols-3 gap-3 mb-6 border-t border-[#8B0000]/20 pt-4">
          {[
            { label: 'Price', value: room.price },
            { label: 'Duration', value: room.duration },
            { label: 'Players', value: room.capacity },
          ].map((detail) => (
            <div key={detail.label} className="text-center">
              <p className="text-[#8B0000] text-xs tracking-widest uppercase mb-1">{detail.label}</p>
              <p className="text-white text-xs font-semibold">{detail.value}</p>
            </div>
          ))}
        </div>

        <a
          href="https://wa.me/971550000000"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center py-3 border border-[#8B0000] text-[#8B0000] text-sm tracking-widest uppercase font-cinzel font-semibold hover:bg-[#8B0000] hover:text-white transition-all duration-300 group-hover:bg-[#8B0000] group-hover:text-white"
        >
          Book This Room
        </a>
      </div>
    </motion.div>
  )
}

export default function Rooms() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-100px' })

  return (
    <section id="rooms" className="py-24 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#8B0000] text-sm tracking-[0.4em] uppercase mb-4">Choose Your Nightmare</p>
          <h2 className="font-cinzel text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-6">
            The Rooms
          </h2>
          <div className="w-16 h-0.5 bg-[#8B0000] mx-auto mb-6" />
          <p className="text-[#C0C0C0]/70 max-w-xl mx-auto text-base leading-relaxed">
            Three uniquely crafted chambers of fear. Each one designed to push your limits, shatter your composure, and haunt your dreams.
          </p>
        </motion.div>

        {/* Room cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>

        {/* Weekday/Weekend note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-[#C0C0C0]/50 text-sm mt-8 tracking-wide"
        >
          Weekday (Mon–Thu): AED 99/person · Weekend (Fri–Sun): AED 129/person
        </motion.p>
      </div>
    </section>
  )
}
