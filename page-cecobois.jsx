/* Page — Article : Défi Cecobois 2026 */

function CeboHero() {
  return (
    <section style={{ position: 'relative', background: 'var(--habitek-ink)', color: '#fff', overflow: 'hidden' }}>
      <Photo label="Photo grand format" hint="maquette / rendu de la structure bois"
             style={{ position: 'absolute', inset: 0, border: 0, borderRadius: 0, opacity: 0.45 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,20,20,0.6) 0%, rgba(20,20,20,0.92) 100%)' }} />
      <div className="wrap" style={{ position: 'relative', padding: '104px 32px 92px' }}>
        <div style={{ marginBottom: 22 }}><a className="backlink" href="competitions.html">← Toutes les compétitions</a></div>
        <Eyebrow light>Défi Cecobois · Édition 2026</Eyebrow>
        <h1 className="display" style={{ color: '#fff', fontSize: 'clamp(38px, 5.4vw, 78px)', maxWidth: '17ch' }}>
          Construire <span style={{ color: 'var(--habitek-yellow)' }}>mieux</span>, en bois, et bas carbone.
        </h1>
        <p style={{ fontSize: 'clamp(17px,1.6vw,20px)', lineHeight: 1.6, color: 'rgba(255,255,255,0.84)', maxWidth: '64ch', margin: '26px 0 0' }}>
          Le Défi Cecobois met les équipes étudiantes au défi de concevoir une structure
          performante en bois d'ingénierie. Voici notre proposition pour l'édition 2026.
        </p>
      </div>
    </section>
  );
}

function CeboIntro() {
  return (
    <section className="section">
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 56, alignItems: 'center' }}>
        <div className="prose" style={{ fontSize: 18, color: 'var(--fg-2)' }}>
          <p>
            Le <b style={{ color: 'var(--habitek-ink)' }}>Défi Cecobois</b> est un concours de conception
            organisé autour de la construction en bois. L'objectif&nbsp;: démontrer qu'une structure
            peut être à la fois <b style={{ color: 'var(--habitek-ink)' }}>solide, économe en énergie et
            faible en carbone</b> — en misant sur des matériaux biosourcés.
          </p>
          <p>
            Pour HABiTEK, c'est le prolongement naturel du travail entamé avec le Ice Box Challenge&nbsp;:
            une enveloppe pensée selon les principes du Passivhaus, mais cette fois avec le bois
            au cœur de la structure.
          </p>
        </div>
        <Photo label="Rendu du projet" hint="vue 3D / maquette de la structure" style={{ aspectRatio: '4/3' }} />
      </div>
    </section>
  );
}

function CeboApproche() {
  const pts = [
    ['Bois d\u2019ingénierie', 'CLT et lamellé-collé pour la structure porteuse — résistant et renouvelable.'],
    ['Enveloppe Passivhaus', 'isolation continue, étanchéité à l\u2019air et ponts thermiques maîtrisés.'],
    ['Bilan carbone', 'matériaux biosourcés qui stockent le carbone plutôt que d\u2019en émettre.'],
    ['Préfabrication', 'panneaux montés en atelier pour un assemblage rapide et précis sur site.'],
  ];
  return (
    <section className="section" style={{ background: 'var(--warm-panel)' }}>
      <div className="wrap">
        <div className="center" style={{ maxWidth: 680, margin: '0 auto 44px' }}>
          <Eyebrow>Notre approche</Eyebrow>
          <h2 className="h-sec">Quatre partis pris de conception</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
          {pts.map(([t, d], i) => (
            <div key={t} className="card" style={{ padding: '26px 28px', display: 'flex', gap: 18, alignItems: 'flex-start' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--habitek-red)', marginTop: 3 }}>0{i + 1}</span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, textTransform: 'uppercase', fontSize: 22, color: 'var(--habitek-ink)', marginBottom: 6 }}>{t}</div>
                <div style={{ fontSize: 15.5, lineHeight: 1.55, color: 'var(--fg-2)' }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CeboResultats() {
  const cells = [
    ['—', 'Classement final — à confirmer après l\u2019événement'],
    ['100 %', 'structure porteuse en bois biosourcé'],
    ['—', 'Réduction de carbone vs structure conventionnelle (à mesurer)'],
  ];
  return (
    <section className="section" style={{ background: 'var(--habitek-ink)', color: '#fff' }}>
      <div className="wrap">
        <Eyebrow light>Résultats</Eyebrow>
        <h2 className="h-sec" style={{ color: '#fff', marginBottom: 36 }}>Ce qu'on retient de l'édition</h2>
        <div className="result-row">
          {cells.map(([big, lbl]) => (
            <div key={lbl} className="result-cell">
              <div className="big" style={{ color: 'var(--habitek-yellow)' }}>{big}</div>
              <div className="lbl" style={{ color: 'rgba(255,255,255,0.78)' }}>{lbl}</div>
            </div>
          ))}
        </div>
        <p className="flag" style={{ marginTop: 30, background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}>
          À remplir : classement, mesures et chiffres réels une fois l'édition 2026 terminée.
        </p>
      </div>
    </section>
  );
}

function CeboGalerie() {
  const shots = ['conception sur ordinateur', 'maquette physique', 'panneaux préfabriqués', 'équipe sur le site', 'détail d\u2019assemblage bois', 'présentation au jury'];
  return (
    <section className="section">
      <div className="wrap">
        <div className="center" style={{ maxWidth: 640, margin: '0 auto 36px' }}>
          <Eyebrow>Galerie</Eyebrow>
          <h2 className="h-sec">Le projet en images</h2>
        </div>
        <div className="gal-grid">
          <Photo className="wide" label="Photo" hint={shots[0]} style={{ height: '100%' }} />
          <Photo label="Photo" hint={shots[1]} style={{ height: '100%' }} />
          <Photo label="Photo" hint={shots[2]} style={{ height: '100%' }} />
          <Photo label="Photo" hint={shots[3]} style={{ height: '100%' }} />
          <Photo className="tall" label="Photo" hint={shots[4]} style={{ height: '100%' }} />
          <Photo className="wide" label="Photo" hint={shots[5]} style={{ height: '100%' }} />
        </div>
        <p className="flag" style={{ marginTop: 22 }}>Maquette : photos réelles à fournir par le club.</p>
      </div>
    </section>
  );
}

function CeboNext() {
  return (
    <section style={{ background: 'var(--habitek-red)', color: '#fff', padding: '60px 0' }}>
      <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
        <div>
          <div className="display" style={{ color: '#fff', fontSize: 'clamp(26px,3vw,40px)' }}>Et la suite&nbsp;?</div>
          <p style={{ margin: '8px 0 0', color: 'rgba(255,255,255,0.9)', fontSize: 17 }}>Notre cabane instrumentée tourne en ce moment même.</p>
        </div>
        <a className="btn btn--ghost-light" href="icebox-2026.html">Voir ICEBOX 2026 en direct →</a>
      </div>
    </section>
  );
}

function PageCecobois() {
  return (
    <>
      <Nav active="competitions.html" />
      <CeboHero />
      <CeboIntro />
      <CeboApproche />
      <CeboResultats />
      <CeboGalerie />
      <CeboNext />
      <SiteFooter />
    </>
  );
}
window.PageCecobois = PageCecobois;
