import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const Datenschutz = () => {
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
            Datenschutzerklärung
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto section-padding py-16 md:py-24">
        <div className="prose-nature">

          {/* 1 */}
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            1. Datenschutz auf einen Blick
          </h2>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Allgemeine Hinweise
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Datenerfassung auf dieser Website
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            <strong className="text-forest-800">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-10" />

          {/* 2 */}
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            2. Hosting
          </h2>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Wir hosten die Inhalte unserer Website bei folgendem Anbieter:
          </p>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Vercel Inc.<br />
            440 N Barranca Ave #4133<br />
            Covina, CA 91723<br />
            USA
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-10" />

          {/* 3 */}
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            3. Allgemeine Hinweise und Pflichtinformationen
          </h2>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Datenschutz
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Hinweis zur verantwortlichen Stelle
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
          </p>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Juliane Stricker Alber<br />
            Angerwiesenweg 7<br />
            39028 Schlanders (Göflan)<br />
            Südtirol, Italien<br /><br />
            Telefon: <a href="tel:+393332946166" className="text-forest-600 hover:text-gold-600 transition-colors">+39 333 2946166</a><br />
            E-Mail: <a href="mailto:info@heilpflanzenschule.it" className="text-forest-600 hover:text-gold-600 transition-colors">info@heilpflanzenschule.it</a>
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-10" />

          {/* 4 */}
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            4. Datenerfassung auf dieser Website
          </h2>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Cookies
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Unsere Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem Rechner keinen Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Kontaktformular
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>

          <h3 className="font-serif text-xl text-forest-700 mt-10 mb-4" style={{ fontWeight: 600 }}>
            Anfrage per E-Mail oder Telefon
          </h3>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Wenn Sie uns per E-Mail oder Telefon kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet.
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-10" />

          {/* 5 */}
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            5. Analyse-Tools und Werbung
          </h2>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Diese Website verwendet keine Analyse-Tools oder Tracking-Software von Drittanbietern.
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-10" />

          {/* 6 */}
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            6. Newsletter
          </h2>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Wenn Sie den auf der Website angebotenen Newsletter beziehen möchten, benötigen wir von Ihnen eine E-Mail-Adresse sowie Informationen, welche uns die Überprüfung gestatten, dass Sie der Inhaber der angegebenen E-Mail-Adresse sind und mit dem Empfang des Newsletters einverstanden sind.
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-10" />

          {/* 7 */}
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            7. Ihre Rechte
          </h2>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
          </p>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-sage-400 to-gold-400 my-10" />

          {/* 8 */}
          <h2 className="font-display text-2xl md:text-3xl text-forest-800 mb-8" style={{ fontWeight: 500 }}>
            8. SSL- bzw. TLS-Verschlüsselung
          </h2>
          <p className="font-sans text-base text-forest-700/80 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
            Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://" auf „https://" wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
          </p>

          <p className="font-sans text-sm text-forest-700/50 mt-16" style={{ fontWeight: 300 }}>
            Stand: Januar 2026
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
            <Link to="/impressum" className="font-sans text-xs text-cream-200/40 hover:text-cream-100 transition-colors">
              Impressum
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Datenschutz
