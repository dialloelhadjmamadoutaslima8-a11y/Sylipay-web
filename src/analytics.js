// Mesure d'audience avec Google Analytics 4.
// Collez ici l'identifiant de mesure (il commence par « G- »).
// Tant qu'il est vide, rien n'est envoyé.
export const GA_ID = 'G-4LPQ3CL97P'

export function initAnalytics() {
  if (!GA_ID || typeof window === 'undefined' || window.gtag) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)

  // Clics suivis sur toute la page : appels, WhatsApp et sites des produits.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a')
    if (!link) return
    const href = link.getAttribute('href') || ''
    if (href.startsWith('tel:')) track('appel_clique', { numero: href.slice(4) })
    else if (href.includes('wa.me/')) track('whatsapp_clique')
    else if (link.classList.contains('product-link')) track('site_produit_visite', { produit: link.dataset.product })
  })
}

export function track(name, params = {}) {
  if (GA_ID && window.gtag) window.gtag('event', name, params)
}
