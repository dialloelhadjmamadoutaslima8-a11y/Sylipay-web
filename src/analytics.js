// Mesure d'audience avec Google Analytics 4.
// Google Analytics ne se charge qu'après l'accord du visiteur (bandeau cookies).
export const GA_ID = 'G-4LPQ3CL97P'
const CONSENT_KEY = 'sylipay-cookies' // 'accepted' | 'refused'

export function getConsent() {
  try { return localStorage.getItem(CONSENT_KEY) } catch { return null }
}

export function setConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value) } catch { /* navigation privée */ }
  if (value === 'accepted') initAnalytics()
  else revokeAnalytics()
}

export function resetConsent() {
  try { localStorage.removeItem(CONSENT_KEY) } catch { /* navigation privée */ }
}

let listening = false

export function initAnalytics() {
  if (!GA_ID || typeof window === 'undefined' || getConsent() !== 'accepted') return
  window[`ga-disable-${GA_ID}`] = false
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'granted' })
    return
  }
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)

  if (listening) return
  listening = true
  // Clics suivis sur toute la page : appels, WhatsApp, e-mail et sites des produits.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a')
    if (!link) return
    const href = link.getAttribute('href') || ''
    if (href.startsWith('tel:')) track('appel_clique', { numero: href.slice(4) })
    else if (href.startsWith('mailto:')) track('email_clique')
    else if (href.includes('wa.me/')) track('whatsapp_clique')
    else if (link.classList.contains('product-link')) track('site_produit_visite', { produit: link.dataset.product })
  })
}

// Retrait du consentement : on coupe Google Analytics et on efface ses cookies.
function revokeAnalytics() {
  if (typeof window === 'undefined') return
  window[`ga-disable-${GA_ID}`] = true
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
  const domain = location.hostname
  document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(name => name.startsWith('_ga')).forEach(name => {
    document.cookie = `${name}=; Max-Age=0; path=/`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`
  })
}

export function track(name, params = {}) {
  if (GA_ID && window.gtag && getConsent() === 'accepted') window.gtag('event', name, params)
}

export function trackPage(path, title) {
  if (GA_ID && window.gtag && getConsent() === 'accepted') window.gtag('event', 'page_view', { page_path: path, page_title: title, page_location: location.href })
}
