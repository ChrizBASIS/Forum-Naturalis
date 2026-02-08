import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useSanityData } from '../hooks/useSanityData'
import { heroQuery } from '../lib/queries'
import { urlFor } from '../lib/sanity'

const FALLBACK = {
  welcomeText: 'Willkommen bei',
  titleLine1: 'Forum',
  titleLine2: 'Naturalis',
  subtitle: 'Natur ist unsere Heimat',
  keywords: ['Natur', 'Gesundheit', 'Selbstversorgung'],
  scrollText: 'Entdecken',
}

const Hero = ({ introComplete }) => {
  const { data } = useSanityData(heroQuery, FALLBACK)
  const heroRef = useRef(null)
  const headingRef = useRef(null)
  const subRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  const heroImage = data?.backgroundImage
    ? urlFor(data.backgroundImage).width(1920).quality(80).url()
    : 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80'

  useEffect(() => {
    if (!introComplete) return

    // Make containers visible now that GSAP takes over
    gsap.set(headingRef.current, { opacity: 1 })
    gsap.set(subRef.current, { opacity: 1 })

    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo(
      headingRef.current.children,
      { y: 120, opacity: 0, rotationX: 40 },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
      }
    )

    tl.fromTo(
      subRef.current.children,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' },
      '-=0.5'
    )

    tl.fromTo(
      scrollIndicatorRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    )

    // Scroll indicator bounce
    gsap.to(scrollIndicatorRef.current, {
      y: 12,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    })
  }, [introComplete])

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background image with parallax */}
      <div className="absolute inset-0">
        <img
          data-parallax="-0.15"
          src={heroImage}
          alt="Wald"
          className="w-full h-[150%] object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/40 via-forest-900/20 to-forest-900/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <div ref={headingRef} className="overflow-hidden" style={{ opacity: 0 }}>
          <p className="font-sans text-xs md:text-sm tracking-[0.5em] uppercase text-gold-400 mb-8">
            {data?.welcomeText || FALLBACK.welcomeText}
          </p>
          <h1
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-cream-50 leading-[0.9] tracking-wide"
            style={{ fontWeight: 300 }}
          >
            {data?.titleLine1 || FALLBACK.titleLine1}
          </h1>
          <h1
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-cream-50 leading-[0.9] tracking-wide italic"
            style={{ fontWeight: 300 }}
          >
            {data?.titleLine2 || FALLBACK.titleLine2}
          </h1>
        </div>

        <div ref={subRef} className="mt-10 flex flex-col items-center gap-6" style={{ opacity: 0 }}>
          <div className="nature-divider" />
          <p className="font-serif text-xl md:text-2xl text-cream-100/90 tracking-wide" style={{ fontWeight: 400 }}>
            {data?.subtitle || FALLBACK.subtitle}
          </p>
          <div className="flex items-center flex-wrap justify-center gap-x-4 gap-y-2 text-sage-300 text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.3em] uppercase font-sans">
            {(data?.keywords || FALLBACK.keywords).map((kw, i, arr) => (
              <React.Fragment key={kw}>
                <span>{kw}</span>
                {i < arr.length - 1 && <span className="text-gold-400 text-xs">✿</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0"
      >
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-cream-200/60">
          {data?.scrollText || FALLBACK.scrollText}
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-cream-200/60 to-transparent" />
      </div>
    </section>
  )
}

export default Hero
