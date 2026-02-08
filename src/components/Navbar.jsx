import React, { useEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'

const Navbar = ({ introComplete }) => {
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    if (!introComplete) return

    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: 'power3.out' }
    )

    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [introComplete])

  return (
    <nav
      ref={navRef}
      style={{ opacity: 0, transform: 'translateY(-100px)' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-cream-200/90 backdrop-blur-md shadow-lg shadow-forest-900/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between section-padding">
        <a href="#" className="group flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full border-2 transition-colors duration-500 flex items-center justify-center ${
            scrolled ? 'border-forest-600' : 'border-cream-200'
          }`}>
            <span className={`text-xs transition-colors duration-500 ${scrolled ? 'text-forest-600' : 'text-cream-200'}`}>
              ✿
            </span>
          </div>
          <span
            className={`font-display text-lg tracking-[0.15em] uppercase transition-colors duration-500 ${
              scrolled ? 'text-forest-800' : 'text-cream-100'
            }`}
            style={{ fontWeight: 400 }}
          >
            Forum Naturalis
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {['Über uns', 'Philosophie', 'Angebote'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, '-').replace(/ü/g, 'ue')}`}
              className={`font-sans text-xs tracking-[0.2em] uppercase transition-colors duration-500 hover:text-gold-500 ${
                scrolled ? 'text-forest-700' : 'text-cream-200'
              }`}
            >
              {item}
            </a>
          ))}
          <a
            href="https://heilpflanzenschule.it"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-sans text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full border transition-all duration-500 hover:bg-forest-600 hover:text-cream-50 hover:border-forest-600 ${
              scrolled
                ? 'border-forest-600 text-forest-700'
                : 'border-cream-200/50 text-cream-200'
            }`}
          >
            Entdecken
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
