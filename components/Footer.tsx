'use client'

export default function Footer() {
  return (
    <footer className="bg-[#020202] border-t border-[#8B0000]/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-cinzel text-xl font-bold text-white tracking-widest uppercase mb-3">
              The Dark Passage
            </h3>
            <p className="text-[#C0C0C0]/50 text-sm leading-relaxed mb-4">
              Dubai&apos;s most terrifying escape room experience. Located at JBR, Jumeirah Beach Residence.
            </p>
            <p className="text-[#8B0000] text-xs tracking-widest italic">
              Will You Make It Out Alive?
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-cinzel text-sm font-bold text-white tracking-widest uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'The Rooms', href: '#rooms' },
                { label: 'Experience', href: '#experience' },
                { label: 'How to Book', href: '#how-to-book' },
                { label: 'Location', href: '#map' },
                { label: 'Book Now', href: '#book' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#C0C0C0]/50 text-sm hover:text-[#8B0000] transition-colors duration-200 tracking-wider"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-cinzel text-sm font-bold text-white tracking-widest uppercase mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:book@thedarkpassage.ae"
                  className="text-[#C0C0C0]/50 text-sm hover:text-[#8B0000] transition-colors duration-200"
                >
                  📧 book@thedarkpassage.ae
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/971550000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C0C0C0]/50 text-sm hover:text-[#8B0000] transition-colors duration-200"
                >
                  💬 WhatsApp: +971 55 000 0000
                </a>
              </li>
              <li className="text-[#C0C0C0]/50 text-sm">
                📍 JBR Walk, Dubai, UAE
              </li>
              <li className="text-[#C0C0C0]/50 text-sm">
                🕐 Mon–Thu 2PM–11PM<br />
                &nbsp;&nbsp;&nbsp;&nbsp;Fri–Sun 12PM–12AM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#8B0000]/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#C0C0C0]/30 text-xs tracking-wider">
            © 2026 The Dark Passage · All Rights Reserved
          </p>
          <p className="text-[#C0C0C0]/20 text-xs tracking-wider">
            JBR, Dubai, UAE · <a href="mailto:book@thedarkpassage.ae" className="hover:text-[#8B0000] transition-colors">book@thedarkpassage.ae</a>
          </p>
          <div className="flex gap-4">
            <span className="text-[#C0C0C0]/30 text-xs">escape room Dubai</span>
            <span className="text-[#C0C0C0]/10">·</span>
            <span className="text-[#C0C0C0]/30 text-xs">horror escape JBR</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
