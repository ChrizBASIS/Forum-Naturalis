import React from 'react'
import { useSanityData } from '../hooks/useSanityData'
import { pillarsQuery } from '../lib/queries'
import { urlFor } from '../lib/sanity'

const defaultPillars = [
  {
    icon: '🌿',
    title: 'Natur',
    subtitle: 'Zurück zu den Wurzeln',
    description:
      'Die Natur ist das älteste Heilmittel der Welt. Lerne, ihre Schätze zu erkennen, zu sammeln und achtsam zu nutzen — von Wildkräutern über Heilpflanzen bis hin zu essbaren Landschaften.',
    imageUrl: 'https://images.unsplash.com/photo-1500829243541-74b677fecc30?w=600&q=80',
    accentColor: 'bg-sage-500',
  },
  {
    icon: '🌸',
    title: 'Gesundheit',
    subtitle: 'Heilung aus der Erde',
    description:
      'Dein Körper ist ein Wunderwerk. Entdecke, wie du mit Pflanzenkraft, Naturheilkunde und bewusster Ernährung dein Wohlbefinden stärkst und in deine natürliche Balance zurückfindest.',
    imageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80',
    accentColor: 'bg-gold-500',
  },
  {
    icon: '🌱',
    title: 'Selbstversorgung',
    subtitle: 'Unabhängig & frei',
    description:
      'Werde Schöpfer deiner eigenen Versorgung. Vom Kräutergarten über Fermentation bis zur Naturkosmetik — lerne die Kunst, mit den Gaben der Natur autark und erfüllt zu leben.',
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
    accentColor: 'bg-earth-500',
  },
]

const FALLBACK = {
  label: 'Unsere drei Säulen',
  heading: 'Die Essenz von / *Forum Naturalis*',
  description: 'Drei Pfeiler tragen unsere Vision — verwurzelt in der Erde, genährt von Wissen, gewachsen durch Gemeinschaft.',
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

const Pillars = () => {
  const { data } = useSanityData(pillarsQuery, FALLBACK)

  const items = data?.items
    ? data.items.map((item) => ({
        ...item,
        imageUrl: item.image ? urlFor(item.image).width(600).quality(80).url() : '',
      }))
    : defaultPillars

  return (
    <section id="philosophie" className="relative py-32 md:py-44 bg-forest-800 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=30"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-7xl mx-auto section-padding relative z-10">
        {/* Section header */}
        <div className="text-center mb-24 reveal">
          <span className="font-sans text-xs tracking-[0.5em] uppercase text-gold-400 block mb-6">
            {data?.label || FALLBACK.label}
          </span>
          <h2
            className="font-display text-4xl md:text-5xl lg:text-7xl text-cream-100 leading-[1.05]"
            style={{ fontWeight: 300 }}
          >
            {renderHeading(data?.heading || FALLBACK.heading)}
          </h2>
          <p className="font-sans text-base md:text-lg text-cream-300/60 mt-8 max-w-2xl mx-auto leading-relaxed" style={{ fontWeight: 300 }}>
            {data?.description || FALLBACK.description}
          </p>
        </div>

        {/* Pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {items.map((pillar, index) => (
            <div
              key={pillar.title}
              className="reveal group"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative rounded-2xl overflow-hidden bg-forest-700/50 backdrop-blur-sm border border-cream-100/5 hover:border-cream-100/15 transition-all duration-700 h-full">
                {/* Image */}
                <div className="img-zoom h-64 overflow-hidden">
                  <img
                    src={pillar.imageUrl}
                    alt={pillar.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-800 via-forest-800/40 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative p-8 -mt-16 z-10">
                  <div className="flex items-center gap-4 mb-5">
                    <div className={`w-12 h-12 rounded-full ${pillar.accentColor || 'bg-sage-500'} flex items-center justify-center shadow-lg`}>
                      <span className="text-xl">{pillar.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl text-cream-100" style={{ fontWeight: 500 }}>
                        {pillar.title}
                      </h3>
                      <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold-400/80">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="font-sans text-sm text-cream-200/60 leading-relaxed" style={{ fontWeight: 300 }}>
                    {pillar.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pillars
