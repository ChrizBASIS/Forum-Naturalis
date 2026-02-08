import React, { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import IntroAnimation from './components/IntroAnimation'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Pillars from './components/Pillars'
import Gallery from './components/Gallery'
import Discover from './components/Discover'
import Footer from './components/Footer'
import Impressum from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'

gsap.registerPlugin(ScrollTrigger)

function HomePage() {
  const [introComplete, setIntroComplete] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (!introComplete) return

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    revealElements.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => el.classList.add('active'),
      })
    })

    // Line grow animations
    const lineElements = document.querySelectorAll('.line-grow')
    lineElements.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        onEnter: () => el.classList.add('active'),
      })
    })

    // Parallax effects
    const parallaxElements = document.querySelectorAll('[data-parallax]')
    parallaxElements.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.2
      const rect = el.parentElement.getBoundingClientRect()
      const isInViewport = rect.top < window.innerHeight && rect.bottom > 0

      gsap.fromTo(el,
        { yPercent: 0 },
        {
          yPercent: speed * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            start: isInViewport ? 'top top' : 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )
    })

    return () => {
      lenis.destroy()
      ScrollTrigger.getAll().forEach((t) => t.kill())
      gsap.ticker.remove(lenis.raf)
    }
  }, [introComplete])

  return (
    <div className="grain">
      <IntroAnimation onComplete={() => setIntroComplete(true)} />
      <div style={{ overflow: introComplete ? 'visible' : 'hidden', height: introComplete ? 'auto' : '100vh' }}>
        <Navbar introComplete={introComplete} />
        <Hero introComplete={introComplete} />
        <About />
        <Pillars />
        <Gallery />
        <Discover />
        <Footer />
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
