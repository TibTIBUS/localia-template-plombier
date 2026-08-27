import {
  ArrowRight,
  Bath,
  Check,
  CheckCircle2,
  Clock3,
  Droplets,
  Euro,
  Flame,
  MapPin,
  MessageSquareText,
  MousePointerClick,
  Navigation,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";

const business = {
  name: "Votre Plombier",
  city: "[VOTRE VILLE]",
  phone: "06 00 00 00 00",
  phoneHref: "+33600000000",
  email: "contact@votre-plombier.fr",
  area: "30 km autour",
};

const services = [
  {
    icon: Droplets,
    title: "Fuite & dépannage",
    copy: "Recherche de fuite, robinetterie, WC, canalisation et intervention rapide.",
    search: `dépannage plomberie ${business.city}`,
  },
  {
    icon: Wrench,
    title: "Débouchage",
    copy: "Évier, douche, WC ou canalisation bouchée : diagnostic et solution durable.",
    search: `débouchage canalisation ${business.city}`,
  },
  {
    icon: Flame,
    title: "Chauffe-eau",
    copy: "Installation, entretien et remplacement de chauffe-eau électrique ou thermodynamique.",
    search: `chauffe-eau ${business.city}`,
  },
  {
    icon: Bath,
    title: "Salle de bains",
    copy: "Rénovation, douche, baignoire, vasque et adaptation de votre espace.",
    search: `rénovation salle de bains ${business.city}`,
  },
];

const testimonials = [
  {
    quote:
      "Intervention rapide, explications claires et chantier laissé impeccable. Je recommande.",
    name: "Exemple d’avis Google",
    detail: "Client à [VILLE]",
  },
  {
    quote:
      "Devis respecté et travail très soigné pour la rénovation complète de notre salle de bains.",
    name: "Exemple d’avis Google",
    detail: "Client à [COMMUNE VOISINE]",
  },
  {
    quote:
      "Disponible, ponctuel et efficace. Notre fuite a été réglée dès le premier passage.",
    name: "Exemple d’avis Google",
    detail: "Client à [VILLE]",
  },
];

const faqs = [
  {
    question: "Dans quelles communes intervenez-vous ?",
    answer: `Nous intervenons à ${business.city} et dans un rayon d’environ ${business.area}. Cette zone sera personnalisée avec les communes réellement desservies par votre entreprise.`,
  },
  {
    question: "Pouvez-vous intervenir rapidement en cas de fuite ?",
    answer:
      "Oui. Appelez-nous pour décrire la situation : nous vous indiquons immédiatement le délai possible et les premiers gestes à effectuer.",
  },
  {
    question: "Le devis est-il gratuit ?",
    answer:
      "Les conditions de devis seront adaptées à votre entreprise. Le client sait ainsi à quoi s’attendre avant de vous contacter.",
  },
  {
    question: "Quels travaux de plomberie réalisez-vous ?",
    answer:
      "Dépannage, recherche de fuite, débouchage, remplacement de chauffe-eau, robinetterie et rénovation de salle de bains.",
  },
];

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: business.name,
    telephone: business.phone,
    email: business.email,
    areaServed: business.city,
    priceRange: "€€",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="demo-ribbon">
        <span className="demo-dot" aria-hidden="true" />
        <span>Démonstration personnalisable</span>
        <span className="demo-separator" aria-hidden="true" />
        <span className="demo-detail">Votre nom, votre ville, vos services</span>
      </div>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#accueil" aria-label="Retour en haut de page">
            <span className="brand-mark" aria-hidden="true">
              <Droplets size={22} strokeWidth={2.3} />
            </span>
            <span>
              <strong>{business.name}</strong>
              <small>Plomberie & chauffage</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navigation principale">
            <a href="#services">Services</a>
            <a href="#visibilite">Visibilité Google</a>
            <a href="#avis">Avis</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="header-call" href={`tel:${business.phoneHref}`}>
            <Phone size={18} aria-hidden="true" />
            <span>
              <small>Appeler maintenant</small>
              <strong>{business.phone}</strong>
            </span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-grid" aria-hidden="true" />
          <div className="shell hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">
                <MapPin size={16} aria-hidden="true" />
                Plombier à {business.city} • {business.area}
              </div>

              <h1>
                Une fuite ?
                <span>Vos futurs clients vous trouvent.</span>
                Ils appellent. Vous intervenez.
              </h1>

              <p className="hero-lead">
                Ce modèle transforme une recherche Google locale en demande de devis :
                un message clair, des preuves rassurantes et un contact accessible en un clic.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href={`tel:${business.phoneHref}`}>
                  <Phone size={19} aria-hidden="true" />
                  Appeler le {business.phone}
                </a>
                <a className="button button-ghost" href="#contact">
                  Demander un devis
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>

              <ul className="hero-benefits" aria-label="Points forts du site">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  Pensé pour Google local
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  Parfait sur smartphone
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  Appel en un clic
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <div className="photo-frame">
                <img
                  src="https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Plombier installant des raccords de canalisation"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="availability-card">
                  <span className="availability-icon" aria-hidden="true">
                    <Clock3 size={20} />
                  </span>
                  <span>
                    <small>Disponibilité à personnaliser</small>
                    <strong>Dépannage rapide</strong>
                  </span>
                </div>
              </div>

              <div className="search-card" aria-label="Exemple de résultat Google local">
                <div className="search-label">
                  <Search size={15} aria-hidden="true" />
                  Ce que recherche votre client
                </div>
                <div className="search-field">plombier {business.city.toLowerCase()}</div>
                <div className="search-result">
                  <span className="result-favicon" aria-hidden="true">
                    <Droplets size={15} />
                  </span>
                  <span>
                    <small>votre-plombier.fr</small>
                    <strong>{business.name} — Dépannage plomberie</strong>
                    <em>Votre entreprise apparaît au bon moment.</em>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="conversion-strip" aria-label="Parcours de conversion">
          <div className="shell conversion-grid">
            <div>
              <span>01</span>
              <Search size={21} aria-hidden="true" />
              <p><strong>On vous cherche</strong> sur Google dans votre secteur.</p>
            </div>
            <div>
              <span>02</span>
              <ShieldCheck size={21} aria-hidden="true" />
              <p><strong>Votre site rassure</strong> en quelques secondes.</p>
            </div>
            <div>
              <span>03</span>
              <Phone size={21} aria-hidden="true" />
              <p><strong>Le prospect appelle</strong> ou demande un devis.</p>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="shell">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Vos prestations</p>
                <h2>Chaque service devient une porte d’entrée vers votre entreprise.</h2>
              </div>
              <p>
                Les pages et les textes seront adaptés aux recherches réellement tapées par
                vos clients, dans votre ville et les communes voisines.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.title}>
                    <div className="service-card-top">
                      <span className="service-icon" aria-hidden="true">
                        <Icon size={25} strokeWidth={1.8} />
                      </span>
                      <span className="service-number">0{index + 1}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                    <div className="search-intent">
                      <Search size={14} aria-hidden="true" />
                      <span>Recherche ciblée : “{service.search}”</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section visibility-section" id="visibilite">
          <div className="shell visibility-grid">
            <div className="visibility-photo">
              <img
                src="https://images.pexels.com/photos/7859953/pexels-photo-7859953.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Technicien intervenant sur une installation de chauffage"
                loading="lazy"
              />
              <div className="photo-caption">
                <Navigation size={20} aria-hidden="true" />
                <span>
                  <strong>Votre zone d’intervention</strong>
                  {business.city} + communes voisines
                </span>
              </div>
            </div>

            <div className="visibility-copy">
              <p className="section-kicker section-kicker-light">Référencement local</p>
              <h2>Être visible au moment précis où le besoin apparaît.</h2>
              <p className="visibility-lead">
                Un client qui tape “plombier + ville” a déjà un problème à résoudre.
                Votre futur site est construit pour capter cette intention et l’amener à
                vous contacter sans hésiter.
              </p>

              <div className="feature-list">
                <div>
                  <span><Search size={20} aria-hidden="true" /></span>
                  <p><strong>Des mots-clés locaux utiles</strong>Nom de ville, communes desservies et services recherchés.</p>
                </div>
                <div>
                  <span><MousePointerClick size={20} aria-hidden="true" /></span>
                  <p><strong>Un parcours sans friction</strong>Téléphone et devis restent accessibles sur chaque écran.</p>
                </div>
                <div>
                  <span><MessageSquareText size={20} aria-hidden="true" /></span>
                  <p><strong>Des réponses qui rassurent</strong>Services, délais, zone et avis répondent aux vraies questions.</p>
                </div>
              </div>

              <div className="seo-note">
                <strong>Ce qui sera personnalisé :</strong>
                <span>vos villes • vos prestations • vos photos • vos avis • vos coordonnées</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section revenue-section">
          <div className="shell revenue-layout">
            <div className="revenue-copy">
              <p className="section-kicker">Pensé pour rapporter</p>
              <h2>Pas une simple carte de visite. Un commercial disponible 24h/24.</h2>
              <p>
                Le site donne immédiatement trois raisons de vous choisir : vous êtes local,
                vous savez résoudre le problème et vous êtes facile à joindre.
              </p>

              <div className="revenue-points">
                <div>
                  <span><Euro size={21} aria-hidden="true" /></span>
                  <p><strong>Plus de demandes qualifiées</strong>Le visiteur arrive avec un besoin concret.</p>
                </div>
                <div>
                  <span><Phone size={21} aria-hidden="true" /></span>
                  <p><strong>Moins de prospects perdus</strong>L’appel est toujours à portée de pouce.</p>
                </div>
                <div>
                  <span><MapPin size={21} aria-hidden="true" /></span>
                  <p><strong>Une présence locale claire</strong>Votre secteur est visible sans chercher.</p>
                </div>
              </div>
            </div>

            <div className="revenue-visual">
              <div className="revenue-photo-wrap">
                <img
                  src="https://cdn.pixabay.com/photo/2013/12/13/21/13/plumber-228010_1280.jpg"
                  alt="Artisan plombier au travail dans une cuisine"
                  loading="lazy"
                />
              </div>
              <div className="metric-card metric-card-top">
                <span>Visite mobile</span>
                <strong>Appel en 1 clic</strong>
                <div className="metric-bar"><i /></div>
              </div>
              <div className="metric-card metric-card-bottom">
                <CheckCircle2 size={22} aria-hidden="true" />
                <span><strong>Message compris</strong> en moins de 5 secondes</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section reviews-section" id="avis">
          <div className="shell">
            <div className="section-heading reviews-heading">
              <div>
                <p className="section-kicker">Preuve sociale</p>
                <h2>Vos vrais avis Google feront le travail à votre place.</h2>
              </div>
              <div className="google-rating-demo">
                <strong>4,9</strong>
                <span className="stars" aria-label="Exemple de note : 4,9 sur 5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={17} fill="currentColor" aria-hidden="true" />
                  ))}
                </span>
                <small>Exemple — vos données ici</small>
              </div>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <article className="testimonial-card" key={testimonial.quote}>
                  <div className="testimonial-stars" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <footer>
                    <span className="avatar-placeholder" aria-hidden="true">A</span>
                    <span><strong>{testimonial.name}</strong><small>{testimonial.detail}</small></span>
                  </footer>
                </article>
              ))}
            </div>
            <p className="demo-disclaimer">Avis fictifs présentés uniquement pour illustrer le futur emplacement de vos témoignages clients.</p>
          </div>
        </section>

        <section className="section faq-section">
          <div className="shell faq-layout">
            <div className="faq-intro">
              <p className="section-kicker">Questions fréquentes</p>
              <h2>Les réponses que vos clients veulent avant d’appeler.</h2>
              <p>
                Une FAQ utile rassure les visiteurs et aide aussi Google à comprendre
                précisément vos services.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question} open={index === 0}>
                  <summary>
                    {faq.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="shell contact-card">
            <div className="contact-copy">
              <p className="section-kicker section-kicker-light">Votre futur site</p>
              <h2>Votre prochain chantier peut commencer par un clic.</h2>
              <p>
                Remplaçons ces informations par les vôtres et transformons ce modèle
                en véritable outil d’acquisition local.
              </p>
              <div className="contact-checks">
                <span><Check size={16} aria-hidden="true" /> Votre identité</span>
                <span><Check size={16} aria-hidden="true" /> Votre secteur</span>
                <span><Check size={16} aria-hidden="true" /> Vos services</span>
                <span><Check size={16} aria-hidden="true" /> Vos avis Google</span>
              </div>
            </div>

            <div className="contact-actions-card">
              <span className="contact-card-label">Coordonnées de démonstration</span>
              <a className="contact-phone" href={`tel:${business.phoneHref}`}>
                <span aria-hidden="true"><Phone size={24} /></span>
                <span><small>Appeler votre entreprise</small><strong>{business.phone}</strong></span>
              </a>
              <a className="button button-primary button-full" href={`mailto:${business.email}?subject=Demande%20de%20devis`}>
                Demander un devis par e-mail
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <p><Clock3 size={15} aria-hidden="true" /> Horaires et délai de réponse à personnaliser</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-top">
          <div className="brand footer-brand">
            <span className="brand-mark" aria-hidden="true"><Droplets size={22} /></span>
            <span><strong>{business.name}</strong><small>Plomberie & chauffage</small></span>
          </div>
          <p>
            Démonstration de site pour artisan plombier. Toutes les coordonnées,
            zones et informations commerciales sont fictives et personnalisables.
          </p>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#visibilite">Visibilité Google</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 {business.name} — Modèle de démonstration</span>
          <span>
            Photos libres : <a href="https://www.pexels.com/photo/plumber-installs-pipe-fittings-6419128/" target="_blank" rel="noreferrer">Pexels</a> & <a href="https://pixabay.com/photos/plumber-handyman-repair-worker-228010/" target="_blank" rel="noreferrer">Pixabay</a>
          </span>
          <span>Mentions légales • Politique de confidentialité</span>
        </div>
      </footer>

      <div className="mobile-contact-bar" aria-label="Actions de contact rapides">
        <a href={`tel:${business.phoneHref}`}>
          <Phone size={18} aria-hidden="true" />
          Appeler
        </a>
        <a href="#contact">
          Demander un devis
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
