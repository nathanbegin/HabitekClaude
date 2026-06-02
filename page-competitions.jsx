/* Page — Compétitions (hub des éditions) */

const EDITIONS = [
  {
    href: 'icebox-2026.html',
    status: 'live',
    statusLabel: 'En cours · Données en direct',
    year: '2026 · en cours',
    name: 'ICEBOX 2026',
    blurb: "Deux cabanes instrumentées — une Novoclimat, une Passivhaus — suivies en temps réel par nos capteurs. Température et humidité comparées, en direct.",
    more: 'Voir les données en direct',
    hint: 'les deux cabanes côte à côte sur le site',
    feature: true,
  },
  {
    href: 'icebox.html',
    status: 'won',
    statusLabel: '1ʳᵉ place · Trophée',
    year: 'Été 2025 · Vieux-Port de Montréal',
    name: 'Ice Box Challenge 2025',
    blurb: "300 kg de glace préservés sur 800 kg, sans aucune climatisation, après 20 jours de canicule. Première édition nord-américaine de la compétition.",
    more: "Lire l'article",
    hint: 'la cabane au Vieux-Port',
  },
  {
    href: 'cecobois-2026.html',
    status: 'soon',
    statusLabel: 'Édition 2026',
    year: '2026 · conception bois',
    name: 'Défi Cecobois',
    blurb: "Concevoir une structure performante et bas carbone en bois d'ingénierie. Notre proposition allie efficacité énergétique et matériaux biosourcés.",
    more: "Lire l'article",
    hint: 'maquette / rendu de la structure bois',
  },
];

function StatusTag({ status, label }) {
  const cls = status === 'won' ? 'status-tag--won' : status === 'live' ? 'status-tag--live' : 'status-tag--soon';
  return (
    <span className={'status-tag ' + cls}>
      {status === 'live' && <span className="live-dot" />}
      {status === 'won' && '🏆'}
      {label}
    </span>
  );
}

function EditionCard({ e }) {
  return (
    <a href={e.href} className={'ed-card' + (e.feature ? ' is-feature' : '')}>
      <div className="ed-card__media">
        <StatusTag status={e.status} label={e.statusLabel} />
        <Photo label="Photo" hint={e.hint} style={{ position: 'absolute', inset: 0, border: 0, borderRadius: 0, height: '100%' }} />
      </div>
      <div className="ed-card__body">
        <div className="ed-card__year">{e.year}</div>
        <h3 className="ed-card__title">{e.name}</h3>
        <p className="ed-card__blurb">{e.blurb}</p>
        <span className="ed-card__more">{e.more} →</span>
      </div>
    </a>
  );
}

function CompetHero() {
  return (
    <section style={{ position: 'relative', background: 'var(--habitek-ink)', color: '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', right: -120, top: -120, width: 380, height: 380, borderRadius: '50%', background: 'var(--habitek-red)', opacity: 0.85 }} />
      <div style={{ position: 'absolute', right: 60, top: 70, width: 18, height: 18, borderRadius: '50%', background: 'var(--habitek-yellow)', boxShadow: '0 0 30px rgba(245,197,24,.6)' }} />
      <div className="wrap" style={{ position: 'relative', padding: '96px 32px 84px' }}>
        <Eyebrow light>Nos compétitions</Eyebrow>
        <h1 className="display" style={{ color: '#fff', fontSize: 'clamp(40px, 5.6vw, 84px)', maxWidth: '15ch' }}>
          On apprend en <span style={{ color: 'var(--habitek-yellow)' }}>construisant</span>, et on le prouve en compétition.
        </h1>
        <p style={{ fontSize: 'clamp(17px,1.6vw,20px)', lineHeight: 1.6, color: 'rgba(255,255,255,0.82)', maxWidth: '62ch', margin: '26px 0 0' }}>
          Chaque édition est un vrai prototype, construit et testé. Voici les défis qu'on a
          relevés — et celui qu'on documente en ce moment même.
        </p>
      </div>
    </section>
  );
}

function EditionsGrid() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="ed-grid">
          {EDITIONS.map(e => <EditionCard key={e.href} e={e} />)}
        </div>
        <p className="flag" style={{ marginTop: 26 }}>
          Maquette : photos, dates et résultats réels à fournir par le club pour chaque édition.
        </p>
      </div>
    </section>
  );
}

function CompetCTA() {
  return (
    <section style={{ background: 'var(--warm-panel)', padding: '72px 0' }}>
      <div className="wrap center" style={{ maxWidth: 720 }}>
        <Eyebrow>Une compétition en tête&nbsp;?</Eyebrow>
        <h2 className="h-sec">Vous voulez nous voir au prochain défi&nbsp;?</h2>
        <p className="lead" style={{ margin: '0 auto 28px' }}>
          Commanditaires, organisateurs, médias — parlons de la prochaine cabane.
        </p>
        <a className="btn btn--primary" href="contact.html#commanditaire">Soutenir le club</a>
      </div>
    </section>
  );
}

function PageCompetitions() {
  return (
    <>
      <Nav active="competitions.html" />
      <CompetHero />
      <EditionsGrid />
      <CompetCTA />
      <SiteFooter />
    </>
  );
}
window.PageCompetitions = PageCompetitions;
