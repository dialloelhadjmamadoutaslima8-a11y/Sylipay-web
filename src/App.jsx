import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Blocks, Check, Code2,
  Menu, Network, ShieldCheck, X,
} from 'lucide-react'
import RequestForm from './RequestForm.jsx'
import CookieConsent from './CookieConsent.jsx'
import { ContactPage, PrivacyPage, TermsPage } from './pages.jsx'
import { initAnalytics, track, trackPage } from './analytics.js'
import { LOCATIONS, PHONES, PUBLIC_EMAIL } from './site.js'
import './styles.css'

const navigation = [['Écosystème', 'ecosysteme'], ['Technologies', 'technologies'], ['À propos', 'apropos'], ['Contact', '/contact']]
const PAGES = {
  contact: { title: 'Contact', Page: ContactPage },
  conditions: { title: 'Conditions d’utilisation', Page: TermsPage },
  confidentialite: { title: 'Politique de confidentialité', Page: PrivacyPage },
}
const SITE_TITLE = 'SYLIPAY TECH — La finance évolue. L’Afrique aussi.'

// Les pages secondaires vivent derrière « #/nom » ; les autres ancres restent sur l’accueil.
function readRoute() {
  const hash = window.location.hash
  return hash.startsWith('#/') && PAGES[hash.slice(2)] ? hash.slice(2) : 'home'
}
const products = [
  {
    number: '01',
    name: 'SYLIChange',
    domain: 'sylichange.com',
    category: 'ACCÈS · CONVERSION',
    pitch: 'Le moyen simple de passer du Mobile Money à la crypto, et inversement.',
    description: 'Achetez, vendez et convertissez vos crypto-actifs avec les moyens de paiement que vous utilisez déjà au quotidien.',
    details: [
      'Achat, vente et conversion de USDT, BTC, ETH et SOL',
      'Paiement par Mobile Money et autres moyens locaux selon disponibilité',
      'Non-custodial : vos crypto-actifs restent dans votre propre wallet',
      'Un parcours clair, pensé pour les débutants comme pour les habitués',
    ],
    audience: 'Particuliers dans les marchés couverts',
    tags: ['Crypto-actifs', 'Mobile Money', 'Non-custodial'],
    logo: 'logos/sylichange-logo.png',
    url: 'https://sylichange.com/',
    tone: 'cyan',
  },
  {
    number: '02',
    name: 'SYLI Payments',
    domain: 'sylipayments.com',
    category: 'PASSERELLE DE PAIEMENT CRYPTO',
    pitch: 'Encaissez en crypto. Sur votre wallet.',
    description: 'La passerelle de paiement crypto pour l’e-commerce, le cross-border, le trading, le gaming et les services numériques. Vos clients paient en crypto, vous encaissez sans compte de dépôt.',
    details: [
      'Paiements acceptés en BTC, ETH, USDT, USDC, SOL, BNB, XRP et XMR',
      'Encaissement automatique : le montant net est versé sur le wallet que vous avez déclaré',
      'API REST : créez un paiement en une seule requête',
      'Checkout SYLI Payments et webhooks pour suivre chaque paiement',
    ],
    audience: 'E-commerce, cross-border, trading, gaming, SaaS et développeurs',
    tags: ['API REST', '8 cryptos acceptées', 'B2B'],
    logo: 'logos/syli-payments-logo.jpg',
    url: 'https://sylipayments.com/',
    tone: 'blue',
  },
  {
    number: '03',
    name: 'Savoir Plus',
    domain: 'savoirplus.io',
    category: 'ÉDUCATION · COMPÉTENCES',
    pitch: 'Apprendre, transmettre et progresser, au même endroit.',
    description: 'La plateforme de formation en ligne qui réunit apprenants, formateurs et organisations pour développer les compétences d’aujourd’hui et de demain.',
    details: [
      'Formations vidéo, ressources et suivi de votre progression',
      'Apprenez à votre rythme, où que vous soyez',
      'Espace formateur pour créer, publier et partager vos cours',
      'Parcours de formation et suivi des équipes pour les entreprises',
    ],
    audience: 'Apprenants, formateurs et entreprises',
    tags: ['Formations en ligne', 'Formateurs', 'Entreprises'],
    logo: 'logos/savoir-plus-logo.svg',
    url: 'https://www.savoirplus.io/',
    tone: 'gold',
  },
]
const capabilities = [
  { number: '01', Icon: Code2, title: 'Infrastructure API', text: 'Des intégrations et des flux numériques conçus pour connecter les services.' },
  { number: '02', Icon: Blocks, title: 'Blockchain', text: 'Des technologies liées aux actifs numériques et aux nouveaux usages financiers.' },
  { number: '03', Icon: Network, title: 'Paiements numériques', text: 'Des solutions qui rapprochent les paiements des usages et marchés locaux.' },
  { number: '04', Icon: ShieldCheck, title: 'Éducation numérique', text: 'Des outils pour rendre les compétences et les ressources plus accessibles.' },
]

function Brand({ footer = false }) {
  return <a className={`brand${footer ? ' brand-footer' : ''}`} href="#accueil" aria-label="SYLIPAY TECH, accueil">
    <img className="brand-logo" src={`${import.meta.env.BASE_URL}logos/sylipay-tech-logo.png`} alt="SYLIPAY TECH" width="722" height="194" />
  </a>
}

function Header({ onRequest }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <>
    <header className="site-header">
      <Brand />
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav id="site-navigation" className={`navigation${menuOpen ? ' navigation-open' : ''}`} aria-label="Navigation principale">
        {navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={event => { event.preventDefault(); setMenuOpen(false); onRequest() }}>Parlons de votre projet <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  </>
}

function Hero() {
  return <section className="hero section-width" id="accueil">
    <div className="hero-copy reveal">
      <p className="eyebrow"><span /> DES IDÉES LOCALES. DES POSSIBILITÉS SANS FRONTIÈRES.</p>
      <h1>La finance évolue.<br />L’Afrique <em>aussi.</em></h1>
      <p className="hero-description">Nous créons des solutions numériques qui rapprochent les personnes, les entreprises et les nouvelles opportunités.</p>
      <div className="hero-actions"><a className="button button-primary" href="#ecosysteme">Explorer notre écosystème <ArrowRight size={17} /></a><a className="text-link" href="#apropos">Qui sommes-nous ?</a></div>
      <div className="hero-caption"><span className="caption-line" /> Pensé à Conakry. Conçu pour les usages d’aujourd’hui.</div>
    </div>
    <div className="hero-art reveal" aria-label="SYLIPAY TECH relie la fintech, les paiements, la blockchain et l’éducation." role="img">
      <div className="art-grid" /><div className="art-glow" />
      <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
      <span className="orbit-point point-one" /><span className="orbit-point point-two" /><span className="orbit-point point-three" />
      <div className="hero-core" aria-label="SYLIPAY TECH"><span className="core-icon">S</span><strong>SYLIPAY</strong><small>TECH</small></div>
      <div className="ecosystem-node node-change"><span className="node-logo"><img src={`${import.meta.env.BASE_URL}logos/sylichange-logo.png`} alt="" /></span><span><strong>SYLIChange</strong><small>ÉCHANGE · CRYPTO</small></span><i /></div>
      <div className="ecosystem-node node-payments"><span className="node-logo"><img src={`${import.meta.env.BASE_URL}logos/syli-payments-logo.jpg`} alt="" /></span><span><strong>SYLI Payments</strong><small>PAIEMENTS · API</small></span><i /></div>
      <div className="ecosystem-node node-learning"><span className="node-logo node-learning-icon"><img src={`${import.meta.env.BASE_URL}logos/savoir-plus-logo.svg`} alt="" /></span><span><strong>Savoir Plus</strong><small>APPRENTISSAGE</small></span><i /></div>
      <div className="art-location"><span /> 09° 32′ N &nbsp; 13° 41′ W</div>
      <a className="art-scroll" href="#ecosysteme" aria-label="Faire défiler vers l’écosystème"><ArrowDown size={15} /></a>
    </div>
  </section>
}

function TrustStrip() {
  return <div className="trust-strip"><div className="section-width trust-inner">
    <span>UN ÉCOSYSTÈME</span><i /><strong>Conçu autour des usages numériques.</strong>
    <div className="trust-topics"><span>FINTECH</span><span>API</span><span>ÉDUCATION</span><span>AFRIQUE</span></div>
  </div></div>
}

function Ecosystem() {
  return <section className="ecosystem section-width section-space" id="ecosysteme">
    <div className="section-heading reveal">
      <div><p className="eyebrow">TROIS SOLUTIONS, UNE MÊME AMBITION</p><h2>Notre écosystème, <br />à votre <em>service.</em></h2></div>
      <p>Des services complémentaires pour accompagner les évolutions de la finance, du commerce et de l’apprentissage.</p>
    </div>
    <div className="product-grid">{products.map(product => {
      const Icon = product.Icon
      return <article className={`product-card product-${product.tone} reveal`} key={product.number}>
        <div className="product-card-top">
          {product.logo ? <img className="product-logo" src={`${import.meta.env.BASE_URL}${product.logo}`} alt={`Logo ${product.name}`} loading="lazy" /> : <span className="product-icon"><Icon size={34} /></span>}
          <span className="product-number">{product.number}</span>
        </div>
        <p className="product-category">{product.category}</p><h3>{product.name}</h3>
        <p className="product-pitch">{product.pitch}</p>
        <p className="product-description">{product.description}</p>
        <ul className="product-details">{product.details.map(detail => <li key={detail}><Check size={15} /><span>{detail}</span></li>)}</ul>
        <p className="product-audience"><strong>Pour qui ?</strong> {product.audience}</p>
        <div className="product-tags">{product.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <a className="product-link" data-product={product.name} href={product.url} target="_blank" rel="noreferrer"><span>Découvrir {product.name}<small>Visiter {product.domain}</small></span> <ArrowUpRight size={18} /></a>
      </article>
    })}</div>
    <p className="ecosystem-note">Les fonctionnalités, moyens de paiement et disponibilités dépendent de chaque solution, des partenaires actifs et des marchés couverts.</p>
  </section>
}

function Technology() {
  return <section className="technology" id="technologies"><div className="section-width technology-inner">
    <div className="section-heading section-heading-light reveal">
      <div><p className="eyebrow">LE SOCLE TECHNOLOGIQUE</p><h2>La technologie, au plus près <br />des <em>besoins réels.</em></h2></div>
      <p>Nous faisons dialoguer les outils numériques pour imaginer des services utiles, accessibles et ancrés dans leur environnement.</p>
    </div>
    <div className="capability-grid">{capabilities.map(({ number, Icon, title, text }) => <article className="capability reveal" key={number}>
      <div className="capability-top"><Icon size={21} /><span>{number}</span></div><h3>{title}</h3><p>{text}</p>
    </article>)}</div>
    <div className="technology-footer"><span className="technology-pulse" /> UNE VISION AFRICAINE. UNE PORTÉE NUMÉRIQUE.</div>
  </div></section>
}


function About() {
  return <section className="about section-width section-space" id="apropos">
    <div className="about-stamp reveal"><span>SYLIPAY</span><strong>GN</strong><small>CONAKRY · GUINÉE</small></div>
    <div className="about-copy reveal">
      <p className="eyebrow">QUI NOUS SOMMES</p><h2>Une ambition née ici, <br />tournée vers <em>demain.</em></h2>
      <p className="about-description">Basée à Conakry, SYLIPAY TECH développe et accompagne des solutions dans la fintech, les paiements numériques, la blockchain et l’éducation.</p>
      <p className="about-description">Notre conviction : la technologie prend tout son sens lorsqu’elle ouvre des possibilités et s’adapte aux réalités de celles et ceux qui l’utilisent.</p>
      <a className="text-link about-link" href="#/contact">Construisons la suite ensemble <ArrowRight size={16} /></a>
      <a className="about-email" href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>
    </div>
    <div className="about-aside reveal"><span className="aside-number">01 — 03</span><blockquote>« Créer des services numériques accessibles et adaptés aux usages africains. »</blockquote><span className="aside-rule" /><span className="aside-caption">NOTRE CONVICTION</span></div>
  </section>
}

function Contact({ onRequest }) {
  return <section className="contact" id="contact"><div className="section-width contact-inner">
    <div><p className="eyebrow">ET SI ON AVANÇAIT ENSEMBLE ?</p><h2>Une idée en tête ? <br /><em>Parlons-en.</em></h2></div>
    <div className="contact-action"><p>Partenariat, projet ou simple prise de contact&nbsp;: nos équipes au Sénégal et en Guinée sont à votre écoute.</p>
      <button className="button button-light" type="button" onClick={onRequest}>Envoyer une demande à SYLIPAY TECH <ArrowUpRight size={17} /></button>
      {PHONES.map((phone, index) => <a key={phone.tel} className={`contact-phone${index ? ' contact-phone-second' : ''}`} href={`tel:${phone.tel}`}>{phone.display} <ArrowUpRight size={13} /></a>)}
      <a className="contact-phone contact-email" href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL} <ArrowUpRight size={13} /></a>
    </div>
    <span className="contact-orbit contact-orbit-one" /><span className="contact-orbit contact-orbit-two" />
  </div></section>
}

function Footer() {
  return <footer className="footer">
    <div className="section-width footer-main">
      <div><Brand footer /><p>La finance évolue.<br />L’Afrique aussi.</p></div>
      <div className="footer-address"><span>RETROUVEZ-NOUS</span>{LOCATIONS.map(place => <strong key={place}>{place}</strong>)}{PHONES.map(phone => <a key={phone.tel} href={`tel:${phone.tel}`}>{phone.display}</a>)}<a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a></div>
      <div className="footer-links"><span>NOTRE ÉCOSYSTÈME</span>{products.map(product => <a key={product.name} href={product.url} target="_blank" rel="noreferrer">{product.name} <ArrowUpRight size={12} /></a>)}</div>
      <div className="footer-links"><span>INFORMATIONS</span><a href="#/contact">Contact</a><a href="#/conditions">Conditions d’utilisation</a><a href="#/confidentialite">Confidentialité</a><button className="footer-cookie-button" type="button" onClick={() => window.dispatchEvent(new Event('cookies:open'))}>Gérer les cookies</button></div>
    </div>
    <div className="section-width footer-bottom"><span>© {new Date().getFullYear()} SYLIPAY TECH. Tous droits réservés.</span><a href="#accueil" onClick={event => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Retour en haut ↑</a></div>
  </footer>
}

export default function App() {
  const [requestOpen, setRequestOpen] = useState(false)
  const [route, setRoute] = useState(readRoute)
  const openRequest = () => { setRequestOpen(true); track('formulaire_ouvert') }
  useEffect(() => { initAnalytics() }, [])
  useEffect(() => {
    const onHash = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    // Page secondaire : on remonte en haut. Accueil : on rejoint la section visée.
    const page = PAGES[route]
    document.title = page ? `${page.title} — SYLIPAY TECH` : SITE_TITLE
    if (page) window.scrollTo(0, 0)
    else {
      const target = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1))
      if (target) target.scrollIntoView()
    }
    trackPage(page ? `/${route}` : '/', document.title)
  }, [route])
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      targets.forEach(target => target.classList.add('is-visible'))
      return undefined
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    targets.forEach(target => observer.observe(target))
    return () => observer.disconnect()
  }, [route])

  const Page = PAGES[route]?.Page
  return <div className="site-shell">
    <Header onRequest={openRequest} />
    <main>{Page ? <Page /> : <><Hero /><TrustStrip /><Ecosystem /><Technology /><About /><Contact onRequest={openRequest} /></>}</main>
    <Footer />
    <RequestForm open={requestOpen} onClose={() => setRequestOpen(false)} />
    <CookieConsent />
  </div>
}
