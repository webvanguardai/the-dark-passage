'use client'

import Hero from '@/components/Hero'
import Rooms from '@/components/Rooms'
import Stats from '@/components/Stats'
import Experience from '@/components/Experience'
import HowToBook from '@/components/HowToBook'
import Testimonials from '@/components/Testimonials'
import MapSection from '@/components/MapSection'
import BookNow from '@/components/BookNow'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import Navbar from '@/components/Navbar'

export default function Home() {
  return (
    <main className="noise-overlay vignette">
      <Navbar />
      <Hero />
      <Rooms />
      <Stats />
      <Experience />
      <HowToBook />
      <Testimonials />
      <MapSection />
      <BookNow />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
