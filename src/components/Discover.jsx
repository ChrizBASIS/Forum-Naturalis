import React from 'react'
import { useSanityData } from '../hooks/useSanityData'
import { discoverQuery } from '../lib/queries'
import { urlFor } from '../lib/sanity'

const defaultOfferings = [
  {
    title: 'Ausbildungen',
    description: 'Fundierte Lehrgänge in Heilpflanzenkunde, Phytotherapie und Naturheilkunde — dein Weg zur zertifizierten Kräuterexpertin.',
    duration: 'ab 6 Monate',
    icon: '📚',
  },
  {
    title: 'Seminare',
    description: 'Intensive Wochenend-Seminare zu Themen wie Wildkräuterküche, Naturkosmetik, Destillation und traditionelle Heilkunst.',
    duration: '2–3 Tage',
    icon: '🌿',
  },
  {
    title: 'Workshops',
    description: 'Praktische Tagesworkshops zum Mitmachen — von Salbenrühren über Tinkturen bis zur Gartengestaltung nach Permakultur.',
    duration: 'Tagesevents',
    icon: '✋',
  },
]

const FALLBACK = {
  label: 'Dein Weg zur Natur',
  heading: 'Die Kraft der Natur / *entdecken*',
  description: 'In unserer Heilpflanzenschule erwarten dich transformative Erfahrungen — vom Anfänger bis zum Experten, von der Theorie in die Praxis.',
  ctaText: 'Bereit, deine Reise zu den Wurzeln der Natur zu beginnen?',
  ctaLabel: 'Zur Heilpflanzenschule',
  ctaUrl: 'https://heilpflanzenschule.it',
}

function renderHeading(text) {
  return text.split(' / ').map((line, i, arr) => {
    const parts = line.split(/\*(.*?)\*/)
    return (
      <React.Fragment key={i}>
        {parts.map((part, j) =>
          j % 2 === 1
            ? <span key={j} className="italic text-sage-300">{part}</span>
            : part
        )}
        {i < arr.length - 1 && <br />}
      </React.Fragment>
    )
  })
}

const Discover = () => {
  const { data } = useSanityData(discoverQuery, FALLBACK)

  const items = data?.offerings || defaultOfferings
  const bgImage = data?.backgroundImage
    ? urlFor(data.backgroundImage).width(1920).quality(60).url()
    : 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1920&q=60'

  return (
    <section id="angebote" className="relative py-32 md:py-44 bg-forest-800 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={bgImage}
          alt=""
          className="w-full h-full object-cover opacity-10"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-7xl mx-auto section-padding relative z-10">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <span className="font-sans text-xs tracking-[0.5em] uppercase text-gold-400 block mb-6">
            {data?.label || FALLBACK.label}
          </span>
          <h2
            className="font-display text-4xl md:text-5xl lg:text-7xl text-cream-100 leading-[1.05] mb-8"
            style={{ fontWeight: 300 }}
          >
            {renderHeading(data?.heading || FALLBACK.heading)}
          </h2>
          <p className="font-sans text-base md:text-lg text-cream-300/60 max-w-2xl mx-auto leading-relaxed" style={{ fontWeight: 300 }}>
            {data?.description || FALLBACK.description}
          </p>
        </div>

        {/* Offering cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-24">
          {items.map((offering, index) => (
            <div
              key={offering.title}
              className="reveal group"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative p-8 md:p-10 rounded-2xl bg-cream-200/[0.03] backdrop-blur-sm border border-cream-100/10 hover:border-gold-400/30 transition-all duration-700 h-full flex flex-col">
                <div className="text-4xl mb-6">{offering.icon}</div>
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-400/80 block mb-3">
                  {offering.duration}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-cream-100 mb-4" style={{ fontWeight: 500 }}>
                  {offering.title}
                </h3>
                <p className="font-sans text-sm text-cream-200/50 leading-relaxed flex-grow" style={{ fontWeight: 300 }}>
                  {offering.description}
                </p>
                <div className="mt-8 flex items-center gap-2 text-gold-400 group-hover:gap-4 transition-all duration-500">
                  <span className="font-sans text-xs tracking-[0.2em] uppercase">Mehr erfahren</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-500 group-hover:translate-x-1">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="reveal text-center">
          <div className="relative inline-block">
            {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 text-3xl text-sage-500/20 animate-float">✿</div>
            <div className="absolute -bottom-6 -right-10 text-2xl text-gold-400/20 animate-float" style={{ animationDelay: '2s' }}>❀</div>

            <p className="font-display text-2xl md:text-3xl text-cream-200 italic mb-10 max-w-xl mx-auto" style={{ fontWeight: 300 }}>
              {data?.ctaText || FALLBACK.ctaText}
            </p>

            <a
              href={data?.ctaUrl || FALLBACK.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn inline-flex items-center gap-3 bg-gold-500 text-forest-900 px-10 py-5 rounded-full font-sans text-sm tracking-[0.2em] uppercase hover:text-cream-50 transition-colors duration-500 shadow-lg shadow-gold-500/20"
            >
              <span>{data?.ctaLabel || FALLBACK.ctaLabel}</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="relative z-10">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <p className="font-sans text-xs text-cream-300/40 mt-6 tracking-wider">
              {(data?.ctaUrl || FALLBACK.ctaUrl).replace(/^https?:\/\//, '')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Discover
