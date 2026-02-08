import React from 'react'
import { Link } from 'react-router-dom'
import { useSanityData } from '../hooks/useSanityData'
import { footerQuery } from '../lib/queries'

const FALLBACK = {
  brandName: 'Forum Naturalis',
  brandDescription: 'Ein Ort, an dem die Weisheit der Natur lebendig wird. Wir verbinden Menschen mit der heilenden Kraft der Pflanzenwelt.',
  navigationLinks: [
    { label: 'Über uns', href: '#ueber-uns', external: false },
    { label: 'Philosophie', href: '#philosophie', external: false },
    { label: 'Angebote', href: '#angebote', external: false },
    { label: 'Heilpflanzenschule ↗', href: 'https://heilpflanzenschule.it', external: true },
  ],
  contactText: 'Natur ✿ Gesundheit ✿ Selbstversorgung',
  websiteUrl: 'https://heilpflanzenschule.it',
  websiteLabel: 'heilpflanzenschule.it',
  copyrightText: 'Forum Naturalis. Alle Rechte vorbehalten.',
}

const Footer = () => {
  const { data } = useSanityData(footerQuery, FALLBACK)

  return (
    <footer className="relative bg-forest-900 pt-24 pb-10 overflow-hidden">
      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />

      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full border-2 border-sage-500/40 flex items-center justify-center">
                <span className="text-sm text-sage-400">✿</span>
              </div>
              <span className="font-display text-xl text-cream-100 tracking-[0.15em] uppercase" style={{ fontWeight: 400 }}>
                {data?.brandName || FALLBACK.brandName}
              </span>
            </div>
            <p className="font-sans text-sm text-cream-300/40 leading-relaxed max-w-sm" style={{ fontWeight: 300 }}>
              {data?.brandDescription || FALLBACK.brandDescription}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-gold-400/80 mb-6">
              Navigation
            </h4>
            <ul className="space-y-4">
              {(data?.navigationLinks || FALLBACK.navigationLinks).map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`font-sans text-sm transition-colors duration-300 ${link.external ? 'text-cream-200/50 hover:text-gold-400' : 'text-cream-200/50 hover:text-cream-100'}`}
                    style={{ fontWeight: 300 }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-gold-400/80 mb-6">
              Verbindung
            </h4>
            <p className="font-sans text-sm text-cream-200/50 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
              {data?.contactText || FALLBACK.contactText}
            </p>
            <a
              href={data?.websiteUrl || FALLBACK.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans text-sm text-sage-400 hover:text-gold-400 transition-colors duration-300"
            >
              <span>{data?.websiteLabel || FALLBACK.websiteLabel}</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream-100/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream-300/25 tracking-wider" style={{ fontWeight: 300 }}>
            © {new Date().getFullYear()} {data?.copyrightText || FALLBACK.copyrightText}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/impressum" className="font-sans text-xs text-cream-300/40 hover:text-cream-100 transition-colors duration-300">
              Impressum
            </Link>
            <Link to="/datenschutz" className="font-sans text-xs text-cream-300/40 hover:text-cream-100 transition-colors duration-300">
              Datenschutzerklärung
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
