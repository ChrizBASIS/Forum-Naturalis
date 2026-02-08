import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const PRELOAD_IMAGES = [
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80',
  'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&q=80',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80',
]

function preloadImages(urls) {
  return Promise.all(
    urls.map(
      (url) =>
        new Promise((resolve) => {
          const img = new Image()
          img.onload = resolve
          img.onerror = resolve
          img.src = url
        })
    )
  )
}

const IntroAnimation = ({ onComplete }) => {
  const overlayRef = useRef(null)
  const logoRef = useRef(null)
  const taglineRef = useRef(null)
  const flowersRef = useRef([])
  const circleRef = useRef(null)

  useEffect(() => {
    let animationDone = false
    let imagesDone = false

    const imagesPromise = preloadImages(PRELOAD_IMAGES).then(() => {
      imagesDone = true
    })

    const finish = () => {
      if (overlayRef.current) {
        overlayRef.current.classList.add('hidden')
      }
      onComplete()
    }

    const tl = gsap.timeline({
      onComplete: () => {
        animationDone = true
        if (imagesDone) {
          finish()
        } else {
          imagesPromise.then(finish)
        }
      },
    })

    // Phase 1: Circle grows
    tl.fromTo(
      circleRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }
    )

    // Phase 2: Logo text reveals
    tl.fromTo(
      logoRef.current,
      { opacity: 0, y: 30, letterSpacing: '0.5em' },
      { opacity: 1, y: 0, letterSpacing: '0.3em', duration: 1, ease: 'power3.out' },
      '-=0.3'
    )

    // Phase 3: Tagline fades in
    tl.fromTo(
      taglineRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.4'
    )

    // Phase 4: Flower petals float in
    tl.fromTo(
      flowersRef.current,
      { opacity: 0, scale: 0, rotation: -180 },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)',
      },
      '-=0.5'
    )

    // Phase 5: Hold for a moment
    tl.to({}, { duration: 0.6 })

    // Phase 6: Everything fades out and overlay lifts
    tl.to(
      [logoRef.current, taglineRef.current, circleRef.current, ...flowersRef.current],
      {
        opacity: 0,
        y: -40,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power2.in',
      }
    )

    tl.to(overlayRef.current, {
      yPercent: -100,
      duration: 1,
      ease: 'power4.inOut',
    })

    return () => tl.kill()
  }, [onComplete])

  const addFlowerRef = (el) => {
    if (el && !flowersRef.current.includes(el)) {
      flowersRef.current.push(el)
    }
  }

  return (
    <div ref={overlayRef} className="intro-overlay">
      <div className="relative flex flex-col items-center justify-center px-6 text-center">
        {/* Decorative circle */}
        <div
          ref={circleRef}
          className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full border border-sage-400/30"
          style={{ opacity: 0 }}
        />

        {/* Floating flower decorations */}
        <div ref={addFlowerRef} className="absolute -top-16 -left-20 text-4xl md:text-5xl opacity-0" style={{ filter: 'drop-shadow(0 0 10px rgba(124, 154, 110, 0.3))' }}>
          ✿
        </div>
        <div ref={addFlowerRef} className="absolute -top-8 right-[-60px] text-3xl md:text-4xl opacity-0 text-sage-300" style={{ filter: 'drop-shadow(0 0 10px rgba(124, 154, 110, 0.3))' }}>
          ❀
        </div>
        <div ref={addFlowerRef} className="absolute bottom-[-40px] -left-12 text-2xl md:text-3xl opacity-0 text-gold-400" style={{ filter: 'drop-shadow(0 0 10px rgba(201, 168, 76, 0.3))' }}>
          ✾
        </div>
        <div ref={addFlowerRef} className="absolute bottom-[-30px] right-[-40px] text-3xl md:text-4xl opacity-0 text-sage-200" style={{ filter: 'drop-shadow(0 0 10px rgba(124, 154, 110, 0.3))' }}>
          ❁
        </div>

        {/* Logo */}
        <h1
          ref={logoRef}
          className="font-display text-3xl md:text-6xl lg:text-7xl text-cream-200 tracking-[0.15em] md:tracking-[0.3em] uppercase opacity-0"
          style={{ fontWeight: 300 }}
        >
          Forum Naturalis
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="mt-6 font-sans text-sm md:text-base text-sage-400 tracking-[0.4em] uppercase opacity-0"
        >
          Natur ist unsere Heimat
        </p>
      </div>
    </div>
  )
}

export default IntroAnimation
