import React from 'react'
import { useSanityData } from '../hooks/useSanityData'
import { galleryQuery } from '../lib/queries'
import { urlFor } from '../lib/sanity'

const defaultGalleryImages = [
  {
    imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80',
    alt: 'Kräuterwiese im Morgenlicht',
    span: 'md:col-span-2 md:row-span-2',
    height: 'h-[300px] md:h-full',
    caption: 'Wildkräuter erkennen & sammeln',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80',
    alt: 'Heilkräuter trocknen',
    span: '',
    height: 'h-[250px] md:h-[280px]',
    caption: 'Traditionelle Verarbeitung',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=600&q=80',
    alt: 'Kräutertee Zubereitung',
    span: '',
    height: 'h-[250px] md:h-[280px]',
    caption: 'Naturheilkunde erleben',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&q=80',
    alt: 'Garten im Sonnenlicht',
    span: '',
    height: 'h-[250px] md:h-[280px]',
    caption: 'Selbstversorgung im Garten',
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1495908333425-29a1e0918c5f?w=800&q=80',
    alt: 'Berglandschaft mit Wildblumen',
    span: 'md:col-span-2',
    height: 'h-[250px] md:h-[280px]',
    caption: 'Exkursionen in die Bergwelt',
  },
]

const FALLBACK = {
  label: 'Impressionen',
  heading: 'Die Natur als / *Lehrmeisterin*',
  description: 'Von der Bergwiese bis zum Kräutergarten — entdecke die Vielfalt unserer Programme und lass dich von der Schönheit der Natur inspirieren.',
  quote: '„In jedem Garten wächst mehr, als der Gärtner gesät hat.“',
  quoteAuthor: '— Altes Sprichwort',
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

const Gallery = () => {
  const { data } = useSanityData(galleryQuery, FALLBACK)

  const images = data?.images
    ? data.images.map((img) => ({
        imageUrl: img.image ? urlFor(img.image).width(800).quality(80).url() : '',
        alt: img.alt || '',
        caption: img.caption || '',
        span: img.span || '',
        height: img.height || 'h-[250px] md:h-[280px]',
      }))
    : defaultGalleryImages

  const dividerImageUrl = data?.dividerImage
    ? urlFor(data.dividerImage).width(1920).quality(80).url()
    : 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80'

  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-sage-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-gold-100 rounded-full blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto section-padding relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 reveal">
          <div>
            <span className="font-sans text-xs tracking-[0.5em] uppercase text-gold-600 block mb-6">
              {data?.label || FALLBACK.label}
            </span>
            <h2
              className="font-display text-4xl md:text-5xl lg:text-7xl text-forest-800 leading-[1.05]"
              style={{ fontWeight: 300 }}
            >
              {renderHeading(data?.heading || FALLBACK.heading)}
            </h2>
          </div>
          <p className="font-sans text-base text-forest-700/70 max-w-md leading-relaxed" style={{ fontWeight: 300 }}>
            {data?.description || FALLBACK.description}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 auto-rows-auto">
          {images.map((image, index) => (
            <div
              key={index}
              className={`reveal-scale img-zoom rounded-xl overflow-hidden relative group ${image.span}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img
                src={image.imageUrl}
                alt={image.alt}
                className={`w-full ${image.height} object-cover`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="font-serif text-cream-100 text-lg" style={{ fontWeight: 400 }}>
                  {image.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-width parallax divider */}
      <div className="mt-32 md:mt-44 relative h-[50vh] md:h-[60vh] overflow-hidden parallax-container">
        <img
          data-parallax="-0.2"
          src={dividerImageUrl}
          alt="Nebelverhangene Berglandschaft"
          className="w-full h-[160%] object-cover"
        />
        <div className="absolute inset-0 bg-forest-900/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center reveal">
            <p className="font-display text-3xl md:text-5xl lg:text-6xl text-cream-50 italic leading-tight max-w-4xl mx-auto px-6" style={{ fontWeight: 300 }}>
              {data?.quote || FALLBACK.quote}
            </p>
            <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold-400 mt-8">
              {data?.quoteAuthor || FALLBACK.quoteAuthor}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery
