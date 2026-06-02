/* Page 3 — Partenaires */

/* 5 partnership tiers, ordered HIGHEST → LOWEST, with vulgarised accroche.
   Amounts and copy per club brief (2025–2026).
   `accent` = couleur de la médaille (rouge, marine, or, argent, bronze). */
const TIERS = [
  { badge: 'visionnaire-net-zero.png',         name: 'Visionnaire Net Zéro',       amount: '2 000 $ et +',   accroche: 'Partenaire stratégique, présence maximale.',                   accent: '#C8102E', metal: 'Rubis' },
  { badge: 'innovateur-durable.png',           name: 'Innovateur Durable',         amount: '1 000 $ – 1 999 $', accroche: 'Votre marque rayonne sur nos réseaux et dans les médias.',  accent: '#1B3A5B', metal: 'Saphir' },
  { badge: 'partenaire-haute-performance.png', name: 'Partenaire Haute Performance', amount: '500 $ – 999 $',  accroche: 'Votre logo voyage avec nous sur le terrain.',                  accent: '#C99A2E', metal: 'Or' },
  { badge: 'collaborateur-eco-tech.png',       name: 'Collaborateur Éco-Tech',     amount: '250 $ – 499 $',  accroche: "Vous faites partie de l'aventure.",                            accent: '#8A8D91', metal: 'Argent' },
  { badge: 'supporteur-energetique.png',       name: 'Supporteur Énergétique',     amount: 'Moins de 250 $', accroche: 'Vous donnez le coup d\u2019envoi. Merci !',                     accent: '#D2792B', metal: 'Bronze' },
];

function PartHero() {
  return (
    <section className="section--tight" style={{ paddingTop: 64, paddingBottom: 24 }}>
      <div className="wrap" style={{ maxWidth: 880 }}>
        <Eyebrow>Partenaires</Eyebrow>
        <h1 className="h-sec">Construire mieux, ça ne se fait pas seul.</h1>
        <div className="prose" style={{ fontSize: 18, color: 'var(--fg-2)' }}>
          <p>
            Nos partenaires sont des entreprises et institutions qui croient, comme nous, que
            l'industrie de la construction peut et doit évoluer. En soutenant HABiTEK, ils
            investissent directement dans la <b style={{ color: 'var(--habitek-ink)' }}>prochaine
            génération de professionnels</b> engagés dans la transition énergétique du bâtiment.
          </p>
        </div>
      </div>
    </section>
  );
}

function PassivhausLien() {
  return (
    <section className="section--tight">
      <div className="wrap">
        <aside className="infobox infobox--warm" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 24, alignItems: 'center', borderRadius: 20 }}>
          <span style={{ fontSize: 44, lineHeight: 1 }}>🏠</span>
          <div>
            <h3 className="display" style={{ fontSize: 24, marginBottom: 10 }}>Passivhaus & partenaires : un lien direct</h3>
            <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.6, color: 'var(--fg-2)' }}>
              Chaque projet HABiTEK est conçu selon les principes du standard
              <b style={{ color: 'var(--habitek-ink)' }}> Passivhaus</b>. Nos partenaires y contribuent
              concrètement : leurs matériaux, leur expertise et leur soutien financier permettent à
              notre équipe de repousser les limites de la performance énergétique — et de le
              démontrer au grand public.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function TierFeatured({ t }) {
  return (
    <article className="tier-feature" style={{ '--accent': t.accent }}>
      <div className="tier-feature__medal">
        <span className="tier-glow" style={{ background: t.accent }} />
        <img src={`../../assets/badges/${t.badge}`} alt={t.name} />
      </div>
      <div className="tier-feature__body">
        <span className="tier-rank">Palier le plus élevé</span>
        <h3 className="tier-feature__name">{t.name}</h3>
        <p className="tier-feature__accroche">{t.accroche}</p>
        <div className="tier-amount tier-amount--lg" style={{ color: t.accent }}>{t.amount}</div>
      </div>
    </article>
  );
}

function TierCard({ t }) {
  return (
    <article className="tier-card" style={{ '--accent': t.accent }}>
      <div className="tier-card__medal">
        <span className="tier-glow" style={{ background: t.accent }} />
        <img src={`../../assets/badges/${t.badge}`} alt={t.name} />
      </div>
      <div className="tier-amount" style={{ color: t.accent }}>{t.amount}</div>
      <p className="tier-card__accroche">{t.accroche}</p>
    </article>
  );
}

function Niveaux() {
  const [top, ...rest] = TIERS;
  return (
    <section className="section" style={{ background: 'var(--warm-panel)' }}>
      <div className="wrap">
        <div className="center" style={{ maxWidth: 660, margin: '0 auto 48px' }}>
          <Eyebrow>Niveaux de partenariat</Eyebrow>
          <h2 className="h-sec">Cinq médailles, cinq façons de bâtir avec nous</h2>
          <p className="lead" style={{ margin: '0 auto' }}>
            Chaque palier ouvre droit à plus de visibilité — du coup d'envoi au partenariat stratégique.
          </p>
        </div>
        <TierFeatured t={top} />
        <div className="tier-grid">
          {rest.map(t => <TierCard key={t.name} t={t} />)}
        </div>
        <div className="center" style={{ marginTop: 44 }}>
          <a className="btn btn--primary" href="contact.html#commanditaire">Explorer le partenariat</a>
        </div>
      </div>
    </section>
  );
}

function LogoWall() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="center" style={{ maxWidth: 640, margin: '0 auto 48px' }}>
          <Eyebrow>Merci à nos partenaires</Eyebrow>
          <h2 className="h-sec">Ils nous font confiance</h2>
          <p className="lead" style={{ margin: '0 auto' }}>
            {SPONSORS.length} entreprises et institutions construisent l'avenir du bâtiment avec nous.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 18 }}>
          {SPONSORS.map(s => <SponsorTile key={s.file} s={s} />)}
        </div>
        <p className="flag" style={{ marginTop: 24 }}>
          Classement par niveau de partenariat à venir — le club fournira la répartition exacte des commanditaires 2025–2026 par palier.
        </p>
      </div>
    </section>
  );
}

function PagePartenaires() {
  return (
    <>
      <Nav active="partenaires.html" />
      <PartHero />
      <PassivhausLien />
      <Niveaux />
      <LogoWall />
      <SiteFooter />
    </>
  );
}
window.PagePartenaires = PagePartenaires;
