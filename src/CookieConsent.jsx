import { useEffect, useState } from 'react'
import { Cookie } from 'lucide-react'
import { getConsent, setConsent } from './analytics.js'

// Bandeau de consentement : visible tant que le visiteur n'a pas choisi.
// Le lien « Gérer les cookies » du pied de page le rouvre (événement cookies:open).
export default function CookieConsent() {
  const [visible, setVisible] = useState(() => !getConsent())

  useEffect(() => {
    const open = () => setVisible(true)
    window.addEventListener('cookies:open', open)
    return () => window.removeEventListener('cookies:open', open)
  }, [])

  if (!visible) return null
  const choose = value => { setConsent(value); setVisible(false) }

  return <div className="cookie-banner" role="dialog" aria-live="polite" aria-labelledby="cookie-title">
    <span className="cookie-icon" aria-hidden="true"><Cookie size={22} /></span>
    <div className="cookie-text">
      <strong id="cookie-title">Votre vie privée compte</strong>
      <p>Avec votre accord, nous utilisons des cookies de mesure d’audience (Google Analytics) pour savoir combien de personnes visitent le site et l’améliorer. Aucun cookie publicitaire. <a href="#/confidentialite">En savoir plus</a></p>
    </div>
    <div className="cookie-actions">
      <button className="button cookie-refuse" type="button" onClick={() => choose('refused')}>Refuser</button>
      <button className="button button-primary" type="button" onClick={() => choose('accepted')}>Accepter</button>
    </div>
  </div>
}
