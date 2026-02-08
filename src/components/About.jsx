import React from 'react'
import { useSanityData } from '../hooks/useSanityData'
import { aboutQuery } from '../lib/queries'
import { urlFor } from '../lib/sanity'

const FALLBACK = {
  label: 'Unsere Vision',
  heading: 'Wo Mensch und / *Natur* sich / begegnen',
  paragraph1: 'Forum Naturalis ist ein Ort der Begegnung — ein lebendiger Raum, in dem uraltes Pflanzenwissen auf moderne Lebenskunst trifft. Wir glauben daran, dass die Natur die kraftvollste Lehrmeisterin ist, die es gibt.',
  paragraph2: 'In einer Welt, die immer schneller wird, schaffen wir Räume der Entschleunigung. Hier lernst du, die Sprache der Pflanzen zu verstehen, deinen Körper mit der Weisheit der Natur zu nähren und ein Leben in Einklang mit den Jahreszeiten zu führen.',
  accentTitle: 'Seit Anbeginn',
  accentSubtitle: 'verbunden mit der Erde',
  features: [
    { icon: '🌿', title: 'Naturverbunden', subtitle: 'seit jeher' },
    { icon: '🌱', title: 'Nachhaltig', subtitle: 'für morgen' },
  ],
}

function renderHeading(text) {
  return text.split(' / ').map((line, i, arr) => {
    const parts = line.split(/\*(.*?)\*/)
    return (
      <React.Fragment key={i}>
        {parts.map((part, j) =>
          j % 2 === 1
            ? <span key={j} className="italic text-forest-600">{part}</span>
            : part
        )}
        {i < arr.length - 1 && <br />}
      </React.Fragment>
    )
  })
}

const About = () => {
  const { data } = useSanityData(aboutQuery, FALLBACK)

  const aboutImage = data?.image
    ? urlFor(data.image).width(800).quality(80).url()
    : 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80'

  return (
    <section id="ueber-uns" className="relative py-32 md:py-44 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage-100 rounded-full blur-3xl opacity-40 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Image */}
          <div className="reveal-left">
            <div className="relative">
              <div className="img-zoom rounded-2xl overflow-hidden shadow-2xl shadow-forest-900/10">
                <img
                  src={aboutImage}
                  alt="Heilpflanzen in der Natur"
                  className="w-full h-[500px] md:h-[600px] object-cover"
                />
              </div>
              {/* Floating accent card */}
              <div className="absolute -bottom-8 -right-6 md:-right-10 bg-forest-700 text-cream-50 px-8 py-6 rounded-xl shadow-xl">
                <p className="font-display text-3xl md:text-4xl italic" style={{ fontWeight: 300 }}>
                  {data?.accentTitle || FALLBACK.accentTitle}
                </p>
                <p className="font-sans text-xs tracking-[0.3em] uppercase mt-2 text-sage-300">
                  {data?.accentSubtitle || FALLBACK.accentSubtitle}
                </p>
              </div>
              {/* Decorative circle */}
              <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-2 border-gold-400/30" />
            </div>
          </div>

          {/* Right: Text */}
          <div className="reveal-right">
            <span className="font-sans text-xs tracking-[0.5em] uppercase text-gold-600 block mb-6">
              {data?.label || FALLBACK.label}
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-forest-800 leading-[1.1] mb-8" style={{ fontWeight: 400 }}>
              {renderHeading(data?.heading || FALLBACK.heading)}
            </h2>

            <div className="line-grow mb-8" />

            <p className="font-sans text-base md:text-lg text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
              {data?.paragraph1 || FALLBACK.paragraph1}
            </p>
            <p className="font-sans text-base md:text-lg text-forest-700/80 leading-relaxed mb-10" style={{ fontWeight: 300 }}>
              {data?.paragraph2 || FALLBACK.paragraph2}
            </p>

            <div className="flex items-center gap-6">
              {(data?.features || FALLBACK.features).map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full ${i === 0 ? 'bg-sage-100' : 'bg-gold-100'} flex items-center justify-center`}>
                    <span className="text-xl">{f.icon}</span>
                  </div>
                  <div>
                    <p className="font-serif text-sm text-forest-800" style={{ fontWeight: 500 }}>{f.title}</p>
                    <p className="font-sans text-xs text-forest-600/60">{f.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
