import { ArrowLeft, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import RequestForm from './RequestForm.jsx'
import { LEGAL_UPDATED, LOCATIONS, PHONES, PUBLIC_EMAIL, WHATSAPP_URL } from './site.js'

const FORM_SERVICE = 'FormSubmit (formsubmit.co)'

function PageHeader({ eyebrow, title, children }) {
  return <header className="page-header">
    <div className="section-width">
      <a className="page-back" href="#accueil"><ArrowLeft size={17} /> Retour à l’accueil</a>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children}
    </div>
  </header>
}

export function ContactPage() {
  return <div className="page">
    <PageHeader eyebrow="CONTACT" title="Parlons de votre projet">
      <p className="page-lead">Partenariat, projet ou simple prise de contact&nbsp;: nos équipes au Sénégal et en Guinée sont à votre écoute.</p>
    </PageHeader>
    <section className="section-width contact-page">
      <div className="contact-cards">
        <a className="contact-card" href={`mailto:${PUBLIC_EMAIL}`}>
          <span className="contact-card-icon"><Mail size={22} /></span>
          <span><small>E-MAIL</small><strong>{PUBLIC_EMAIL}</strong></span>
        </a>
        <div className="contact-card">
          <span className="contact-card-icon"><Phone size={22} /></span>
          <span><small>TÉLÉPHONE</small>{PHONES.map(phone => <a key={phone.tel} href={`tel:${phone.tel}`}><strong>{phone.display}</strong></a>)}</span>
        </div>
        <a className="contact-card" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          <span className="contact-card-icon contact-card-whatsapp"><MessageCircle size={22} /></span>
          <span><small>WHATSAPP</small><strong>Écrivez-nous directement</strong></span>
          <ArrowUpRight className="contact-card-arrow" size={18} />
        </a>
        <div className="contact-card">
          <span className="contact-card-icon"><MapPin size={22} /></span>
          <span><small>NOS ÉQUIPES</small>{LOCATIONS.map(place => <strong key={place}>{place}</strong>)}</span>
        </div>
        <p className="contact-hours">Nous répondons en général sous 48&nbsp;heures ouvrées.</p>
      </div>
      <RequestForm inline />
    </section>
  </div>
}

function LegalPage({ route, eyebrow, title, intro, sections }) {
  return <div className="page">
    <PageHeader eyebrow={eyebrow} title={title}>
      <p className="page-updated">Dernière mise à jour&nbsp;: {LEGAL_UPDATED}</p>
    </PageHeader>
    <article className="section-width legal">
      {intro && <p className="legal-intro">{intro}</p>}
      <nav className="legal-toc" aria-label="Sommaire">
        <strong>Sommaire</strong>
        <ol>{sections.map(([heading], index) => <li key={heading}><a href={`#/${route}`} onClick={event => { event.preventDefault(); document.getElementById(`legal-${index}`)?.scrollIntoView({ behavior: 'smooth' }) }}>{heading}</a></li>)}</ol>
      </nav>
      {sections.map(([heading, body], index) => <section key={heading} id={`legal-${index}`}>
        <h2>{index + 1}. {heading}</h2>
        {body}
      </section>)}
    </article>
  </div>
}

const contactLine = <p>Pour toute question, écrivez-nous à <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a> ou utilisez la <a href="#/contact">page Contact</a>.</p>

export function TermsPage() {
  return <LegalPage route="conditions" eyebrow="CONDITIONS D’UTILISATION" title="Conditions d’utilisation" intro="Les présentes conditions encadrent l’utilisation du site de SYLIPAY TECH. En naviguant sur le site, vous les acceptez." sections={[
    ['Éditeur du site', <>
      <p>Le site est édité par <strong>SYLIPAY TECH</strong>, dont les équipes sont basées à Conakry (République de Guinée) et au Sénégal.</p>
      <p>Contact&nbsp;: <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a> · {PHONES.map(phone => phone.display).join(' · ')}</p>
      <p>Hébergement&nbsp;: GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
    </>],
    ['Objet du site', <p>Le site présente SYLIPAY TECH et son écosystème de solutions&nbsp;: SYLIChange, SYLI Payments et Savoir Plus. Il permet aussi de nous adresser une demande de contact, de partenariat ou d’intégration.</p>],
    ['Accès au site', <p>Le site est accessible gratuitement, à tout moment, sauf interruption pour maintenance ou en cas de force majeure. Nous pouvons faire évoluer, suspendre ou interrompre tout ou partie du site sans préavis.</p>],
    ['Nature des informations', <>
      <p>Les contenus du site sont fournis à titre d’information générale. Ils ne constituent ni un conseil financier, juridique ou fiscal, ni une offre ou une recommandation d’investissement.</p>
      <p>Les crypto-actifs sont volatils et comportent un risque de perte en capital. Les fonctionnalités, moyens de paiement et disponibilités décrits dépendent de chaque solution, des partenaires actifs et des marchés couverts.</p>
    </>],
    ['Services de l’écosystème', <p>SYLIChange, SYLI Payments et Savoir Plus disposent de leurs propres sites et de leurs propres conditions. L’utilisation de chacun de ces services est régie par les conditions publiées sur son site, que vous devez accepter avant de l’utiliser.</p>],
    ['Formulaire de demande', <p>En utilisant le formulaire, vous vous engagez à fournir des informations exactes et à ne pas l’utiliser à des fins abusives (envois en masse, contenus illicites, tentative de fraude). Une demande ne vaut pas engagement contractuel de la part de SYLIPAY TECH.</p>],
    ['Propriété intellectuelle', <p>Les marques, logos, textes, visuels et éléments graphiques du site sont la propriété de SYLIPAY TECH ou de ses partenaires. Toute reproduction ou réutilisation, totale ou partielle, sans autorisation écrite préalable est interdite.</p>],
    ['Liens vers d’autres sites', <p>Le site contient des liens vers des sites tiers, dont ceux des produits de l’écosystème. Nous ne sommes pas responsables du contenu ni des pratiques des sites que nous ne contrôlons pas.</p>],
    ['Responsabilité', <p>Nous faisons notre possible pour que les informations du site soient exactes et à jour, sans pouvoir le garantir. SYLIPAY TECH ne saurait être tenue responsable d’un dommage résultant de l’utilisation du site, d’une indisponibilité temporaire ou d’une décision prise sur la seule base de ses contenus.</p>],
    ['Données personnelles et cookies', <p>Le traitement de vos données et l’usage des cookies sont décrits dans notre <a href="#/confidentialite">politique de confidentialité</a>.</p>],
    ['Modification des conditions', <p>Nous pouvons modifier ces conditions à tout moment. La version en vigueur est celle publiée sur cette page, avec sa date de mise à jour.</p>],
    ['Droit applicable', <><p>Les présentes conditions sont soumises au droit de la République de Guinée. En cas de différend, nous privilégierons une solution amiable&nbsp;; à défaut, les juridictions compétentes de Conakry seront saisies.</p>{contactLine}</>],
  ]} />
}

export function PrivacyPage() {
  return <LegalPage route="confidentialite" eyebrow="CONFIDENTIALITÉ" title="Politique de confidentialité" intro="Cette politique explique quelles données nous collectons sur ce site, pourquoi, combien de temps nous les gardons et comment exercer vos droits." sections={[
    ['Responsable du traitement', <p><strong>SYLIPAY TECH</strong>, Conakry (République de Guinée) et Sénégal. Contact pour toute question sur vos données&nbsp;: <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>.</p>],
    ['Données collectées', <>
      <p><strong>Quand vous envoyez une demande</strong>&nbsp;: nom, entreprise ou organisation, adresse e-mail, téléphone ou WhatsApp, type de demande, produit(s) concerné(s) et contenu de votre message.</p>
      <p><strong>Quand vous naviguez, si vous l’acceptez</strong>&nbsp;: des données de mesure d’audience (pages vues, durée de visite, type d’appareil et de navigateur, pays et ville approximatifs, clics sur les boutons de contact). Elles ne permettent pas de vous identifier nommément.</p>
      <p><strong>Données techniques</strong>&nbsp;: comme tout site web, notre hébergeur enregistre l’adresse IP et la date de connexion pour assurer la sécurité et le bon fonctionnement du service.</p>
    </>],
    ['Pourquoi nous les utilisons', <ul>
      <li>Répondre à votre demande et assurer le suivi de notre échange (base&nbsp;: votre démarche et notre intérêt à vous répondre).</li>
      <li>Mesurer la fréquentation du site et l’améliorer (base&nbsp;: votre consentement, que vous pouvez retirer à tout moment).</li>
      <li>Garantir la sécurité du site (base&nbsp;: notre intérêt légitime).</li>
    </ul>],
    ['Qui reçoit vos données', <>
      <p>Vos données sont destinées aux seules équipes de SYLIPAY TECH. Elles ne sont jamais vendues ni louées. Nous faisons appel aux prestataires suivants&nbsp;:</p>
      <ul>
        <li><strong>{FORM_SERVICE}</strong>&nbsp;: transmet les demandes du formulaire à nos boîtes e-mail.</li>
        <li><strong>Google Analytics</strong> (Google)&nbsp;: mesure d’audience, uniquement si vous l’acceptez. Les signaux publicitaires sont désactivés.</li>
        <li><strong>Google Fonts</strong> (Google)&nbsp;: affichage de la police du site.</li>
        <li><strong>GitHub Pages</strong> (GitHub, Inc.)&nbsp;: hébergement du site.</li>
      </ul>
      <p>Certains de ces prestataires sont situés hors de Guinée et du Sénégal, notamment aux États-Unis. Nous ne leur transmettons que les données nécessaires à leur service.</p>
    </>],
    ['Durée de conservation', <ul>
      <li>Demandes envoyées par le formulaire&nbsp;: le temps de traiter votre demande, puis au maximum 3&nbsp;ans après notre dernier échange.</li>
      <li>Données de mesure d’audience&nbsp;: selon la durée configurée dans Google Analytics, au maximum 14&nbsp;mois.</li>
      <li>Votre choix concernant les cookies&nbsp;: conservé dans votre navigateur jusqu’à ce que vous le modifiiez ou effaciez les données du site.</li>
    </ul>],
    ['Cookies', <>
      <p>Au premier passage, un bandeau vous demande votre accord. Sans votre accord, aucun cookie de mesure d’audience n’est déposé et Google Analytics n’est pas chargé.</p>
      <ul>
        <li><strong>_ga</strong> et <strong>_ga_*</strong> (Google Analytics)&nbsp;: distinguent les visites de manière anonyme. Déposés seulement si vous acceptez, pour 2&nbsp;ans au maximum.</li>
        <li><strong>sylipay-cookies</strong> (stockage local de votre navigateur)&nbsp;: mémorise votre choix. Nécessaire, sans mesure ni suivi.</li>
      </ul>
      <p>Vous pouvez changer d’avis à tout moment&nbsp;: <button className="legal-cookie-button" type="button" onClick={() => window.dispatchEvent(new Event('cookies:open'))}>Gérer les cookies</button></p>
    </>],
    ['Vos droits', <>
      <p>Vous pouvez demander à accéder à vos données, à les corriger ou à les faire effacer, vous opposer à leur utilisation ou retirer votre consentement. Écrivez-nous à <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>&nbsp;; nous vous répondrons dans un délai d’un mois.</p>
      <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l’autorité de protection des données compétente, par exemple la Commission de protection des données personnelles (CDP) au Sénégal.</p>
    </>],
    ['Sécurité', <p>Le site est servi en connexion chiffrée (HTTPS). L’accès aux demandes reçues est réservé aux personnes de SYLIPAY TECH qui en ont besoin pour vous répondre.</p>],
    ['Modification de cette politique', <><p>Nous pouvons mettre à jour cette politique, notamment si nous ajoutons un service. La date de dernière mise à jour figure en haut de la page.</p>{contactLine}</>],
  ]} />
}
