import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const Impressum = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-cream-200">
      {/* Header */}
      <div className="bg-forest-800 pt-32 pb-20">
        <div className="max-w-4xl mx-auto section-padding">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.2em] uppercase text-sage-400 hover:text-cream-100 transition-colors duration-300 mb-8"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13 8H3M3 8L7 4M3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Zurück zur Startseite
          </Link>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream-100" style={{ fontWeight: 300 }}>
            Impressum
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto section-padding py-16 md:py-24">
        <div className="prose-nature">
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            Angaben gemäß § 5 TMG / Informationspflicht laut § 5 E-Commerce Gesetz
          </h2>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Betreiber und Kontakt
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-2" style={{ fontWeight: 300 }}>
            Juliane Stricker Alber<br />
            Heilpflanzenschule Südtirol<br />
            Angerwiesenweg 7<br />
            39028 Schlanders (Göflan)<br />
            Südtirol, Italien
          </p>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Telefon: <a href="tel:+393332946166" className="text-forest-600 hover:text-gold-600 transition-colors">+39 333 2946166</a><br />
            E-Mail: <a href="mailto:info@heilpflanzenschule.it" className="text-forest-600 hover:text-gold-600 transition-colors">info@heilpflanzenschule.it</a>
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-8" />

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Steuernummer
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Steuernummer: [Wird ergänzt]<br />
            MwSt.-Nr.: [Wird ergänzt]
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Berufsbezeichnung
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Freiberufliche Tätigkeit im Bereich Erwachsenenbildung und Naturheilkunde.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Juliane Stricker Alber<br />
            Angerwiesenweg 7<br />
            39028 Schlanders (Göflan)<br />
            Südtirol, Italien
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-8" />

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Streitschlichtung
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-forest-600 hover:text-gold-600 transition-colors underline">
              https://ec.europa.eu/consumers/odr/
            </a>
            <br /><br />
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Haftung für Inhalte
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Haftung für Links
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Urheberrecht
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen und italienischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Bildnachweis
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Die auf dieser Website verwendeten Bilder stammen aus eigener Produktion sowie von Unsplash.com und unterliegen den jeweiligen Lizenzbedingungen.
          </p>
        </div>
      </div>

      {/* Footer mini */}
      <div className="bg-forest-900 py-8">
        <div className="max-w-4xl mx-auto section-padding flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="font-display text-sm text-cream-200/60 tracking-[0.15em] uppercase hover:text-cream-100 transition-colors">
            Forum Naturalis
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/datenschutz" className="font-sans text-xs text-cream-200/40 hover:text-cream-100 transition-colors">
              Datenschutzerklärung
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Impressum
