import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Loader2, Send, X } from 'lucide-react'
import { track } from './analytics.js'

// Adresses qui reçoivent les demandes : la première en destinataire principal,
// les suivantes en copie. Si la liste est vide, la demande part par WhatsApp.
export const CONTACT_EMAILS = ['contact@sylipay.app', 'eltaslima@sylichange.com']
const [CONTACT_EMAIL, ...CC_EMAILS] = CONTACT_EMAILS
const WHATSAPP_NUMBER = '224612434241'

const REQUEST_TYPES = ['Partenariat', 'Intégration API', 'Utiliser un produit', 'Autre demande']
const PRODUCTS = ['SYLIChange', 'SYLI Payments', 'Savoir Plus']
const ALL = 'Les 3 produits'

const emptyForm = { name: '', company: '', email: '', phone: '', type: '', products: [], message: '', website: '' }

function summary(form) {
  return [
    `Nom : ${form.name}`,
    form.company && `Entreprise : ${form.company}`,
    `E-mail : ${form.email}`,
    form.phone && `Téléphone / WhatsApp : ${form.phone}`,
    `Type de demande : ${form.type}`,
    `Produit(s) : ${form.products.join(', ')}`,
    '',
    form.message,
  ].filter(line => line !== false && line !== '').join('\n')
}

export default function RequestForm({ open, onClose, inline = false }) {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const firstField = useRef(null)

  useEffect(() => {
    if (inline || !open) return undefined
    const onKey = event => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    firstField.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose, inline])

  if (!inline && !open) return null

  const set = key => event => setForm({ ...form, [key]: event.target.value })
  const allSelected = PRODUCTS.every(product => form.products.includes(product))
  const toggleProduct = product => {
    if (product === ALL) return setForm({ ...form, products: allSelected ? [] : [...PRODUCTS] })
    const products = form.products.includes(product) ? form.products.filter(p => p !== product) : [...form.products, product]
    setForm({ ...form, products: PRODUCTS.filter(p => products.includes(p)) })
  }
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Demande via le site SYLIPAY TECH\n\n${summary(form)}`)}`

  async function submit(event) {
    event.preventDefault()
    if (!form.type) return setError('Choisissez le type de demande.')
    if (form.products.length === 0) return setError('Choisissez au moins un produit.')
    if (form.website) return setStatus('sent') // champ piège rempli par un robot
    setError('')
    if (!CONTACT_EMAIL) {
      window.open(whatsappUrl, '_blank', 'noopener')
      return setStatus('sent')
    }
    setStatus('sending')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Nouvelle demande SYLIPAY TECH — ${form.type} — ${form.name}`,
          _template: 'table',
          _captcha: 'false',
          ...(CC_EMAILS.length && { _cc: CC_EMAILS.join(',') }),
          _replyto: form.email,
          Nom: form.name,
          Entreprise: form.company || '—',
          'E-mail': form.email,
          'Téléphone / WhatsApp': form.phone || '—',
          'Type de demande': form.type,
          'Produit(s) concerné(s)': allSelected ? `${ALL} (${PRODUCTS.join(', ')})` : form.products.join(', '),
          Message: form.message,
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || String(result.success) === 'false') throw new Error(result.message || 'Envoi refusé')
      track('demande_envoyee', { type_demande: form.type, produits: form.products.join(', ') })
      setStatus('sent')
    } catch {
      track('demande_echec', { type_demande: form.type })
      setStatus('error')
    }
  }

  function close() {
    if (status === 'sent') { setForm(emptyForm); setStatus('idle') }
    onClose?.()
  }

  const content = <>
      {!inline && <button className="request-close" type="button" onClick={close} aria-label="Fermer"><X size={22} /></button>}

      {status === 'sent' ? <div className="request-done">
        <span className="request-done-icon"><Check size={30} /></span>
        <h3 id="request-title">Merci, votre demande est envoyée.</h3>
        <p>L’équipe SYLIPAY TECH l’a bien reçue et vous répondra rapidement à l’adresse {form.email || 'indiquée'}.</p>
        <button className="button button-primary" type="button" onClick={close}>{inline ? 'Envoyer une autre demande' : 'Fermer'}</button>
      </div> : <form onSubmit={submit} noValidate={false}>
        {!inline && <p className="request-eyebrow">SYLIPAY TECH</p>}
        <h3 id="request-title">Envoyer une demande</h3>
        <p className="request-intro">Partenariat, intégration API ou question sur l’un de nos produits : décrivez votre besoin, nous vous répondons rapidement.</p>

        <div className="request-grid">
          <label>Nom complet *<input ref={firstField} required autoComplete="name" value={form.name} onChange={set('name')} /></label>
          <label>Entreprise / organisation<input autoComplete="organization" value={form.company} onChange={set('company')} /></label>
          <label>E-mail *<input required type="email" autoComplete="email" value={form.email} onChange={set('email')} /></label>
          <label>Téléphone / WhatsApp<input type="tel" autoComplete="tel" placeholder="+224 …" value={form.phone} onChange={set('phone')} /></label>
        </div>

        <fieldset>
          <legend>Type de demande *</legend>
          <div className="request-chips">{REQUEST_TYPES.map(type => <button key={type} type="button" className={form.type === type ? 'is-on' : ''} aria-pressed={form.type === type} onClick={() => setForm({ ...form, type })}>{type}</button>)}</div>
        </fieldset>

        <fieldset>
          <legend>Produit(s) concerné(s) *</legend>
          <div className="request-chips">
            <button type="button" className={allSelected ? 'is-on' : ''} aria-pressed={allSelected} onClick={() => toggleProduct(ALL)}>{ALL}</button>
            {PRODUCTS.map(product => { const on = form.products.includes(product); return <button key={product} type="button" className={on ? 'is-on' : ''} aria-pressed={on} onClick={() => toggleProduct(product)}>{product}</button> })}
          </div>
        </fieldset>

        <label className="request-message">Votre demande *<textarea required rows={5} placeholder="Décrivez votre projet, votre besoin ou votre question…" value={form.message} onChange={set('message')} /></label>
        <input className="request-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set('website')} />

        {error && <p className="request-error" role="alert">{error}</p>}
        {status === 'error' && <p className="request-error" role="alert">L’envoi n’a pas abouti. Réessayez, ou <a href={whatsappUrl} target="_blank" rel="noreferrer">envoyez-la par WhatsApp</a>.</p>}

        <p className="request-legal">Vos informations servent uniquement à traiter votre demande et à vous répondre. <a href="#/confidentialite" onClick={() => onClose?.()}>Politique de confidentialité</a></p>

        <button className="button button-primary request-submit" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? <><Loader2 size={18} className="spin" /> Envoi en cours…</> : <>Envoyer la demande <Send size={17} /></>}
        </button>
        <a className="request-alt" href={whatsappUrl} target="_blank" rel="noreferrer">Préférez WhatsApp ? Écrivez-nous directement <ArrowUpRight size={15} /></a>
      </form>}
  </>

  if (inline) return <div className="request-dialog request-inline">{content}</div>

  return <div className="request-overlay" onMouseDown={event => { if (event.target === event.currentTarget) close() }}>
    <div className="request-dialog" role="dialog" aria-modal="true" aria-labelledby="request-title">{content}</div>
  </div>
}
