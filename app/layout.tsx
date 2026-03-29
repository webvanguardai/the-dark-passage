import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Dark Passage | Horror Escape Room Dubai | JBR',
  description: 'Dubai\'s most terrifying escape room experience at JBR. 3 horror rooms, live actors, cinematic effects. Book your fate now — escape room Dubai, horror escape room Dubai, best escape room JBR.',
  keywords: 'escape room Dubai, horror escape room Dubai, escape room JBR, best escape room Dubai, scary escape room Dubai, live actor escape room, escape room near me Dubai, The Dark Passage',
  openGraph: {
    title: 'The Dark Passage | Horror Escape Room Dubai',
    description: 'Will you make it out alive? Dubai\'s most terrifying escape room at JBR. Live actors, cinematic horror, 3 rooms of pure fear.',
    url: 'https://the-dark-passage.vercel.app',
    siteName: 'The Dark Passage',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'The Dark Passage - Horror Escape Room Dubai',
      },
    ],
    locale: 'en_AE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Dark Passage | Horror Escape Room Dubai',
    description: 'Will you make it out alive? Dubai\'s most terrifying escape room at JBR.',
    images: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&h=630&fit=crop'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: 'YOUR_GA4_VERIFICATION_CODE',
  },
  alternates: {
    canonical: 'https://the-dark-passage.vercel.app',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
        {/* GA4 Placeholder */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
        {/* JSON-LD LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "The Dark Passage",
              "description": "Dubai's most terrifying horror escape room experience at JBR. 3 rooms, live actors, cinematic effects.",
              "url": "https://the-dark-passage.vercel.app",
              "email": "book@thedarkpassage.ae",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "JBR - Jumeirah Beach Residence",
                "addressLocality": "Dubai",
                "addressCountry": "AE"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 25.0773,
                "longitude": 55.1330
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
                  "opens": "14:00",
                  "closes": "23:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Friday", "Saturday", "Sunday"],
                  "opens": "12:00",
                  "closes": "00:00"
                }
              ],
              "priceRange": "AED 99-129 per person",
              "image": "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&h=630&fit=crop",
              "sameAs": [
                "https://wa.me/971550000000"
              ]
            })
          }}
        />
        {/* JSON-LD Event Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Event",
              "name": "The Dark Passage - Horror Escape Room Experience",
              "description": "Immersive horror escape room with live actors, cinematic effects, and mind-bending puzzles in Dubai.",
              "location": {
                "@type": "Place",
                "name": "The Dark Passage",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "JBR - Jumeirah Beach Residence",
                  "addressLocality": "Dubai",
                  "addressCountry": "AE"
                }
              },
              "organizer": {
                "@type": "Organization",
                "name": "The Dark Passage",
                "url": "https://the-dark-passage.vercel.app"
              },
              "offers": {
                "@type": "Offer",
                "price": "99",
                "priceCurrency": "AED",
                "availability": "https://schema.org/InStock",
                "url": "https://wa.me/971550000000"
              },
              "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
              "eventStatus": "https://schema.org/EventScheduled"
            })
          }}
        />
      </head>
      <body className="font-inter bg-[#050505] text-white">
        {children}
      </body>
    </html>
  )
}
