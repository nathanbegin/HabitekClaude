/* Page 2 — L'équipe */

const POLES = ['Tous', 'Exécutif', 'Conception', 'Construction', 'Communications'];

/* Placeholder roster — names/photos to be supplied by the club. */
const TEAM = [
  { pole: 'Exécutif',       role: 'Capitaine',                prog: 'Génie de la construction' },
  { pole: 'Exécutif',       role: 'Co-capitaine',             prog: 'Génie mécanique' },
  { pole: 'Exécutif',       role: 'Trésorier·ère',            prog: 'Génie de la construction' },
  { pole: 'Conception',     role: 'Responsable conception',   prog: 'Architecture' },
  { pole: 'Conception',     role: 'Modélisation thermique',   prog: 'Génie mécanique du bâtiment' },
  { pole: 'Conception',     role: 'Enveloppe & détails',      prog: 'Génie de la construction' },
  { pole: 'Conception',     role: 'Modélisation BIM',         prog: 'Génie de la construction' },
  { pole: 'Construction',   role: 'Responsable chantier',     prog: 'Génie de la construction' },
  { pole: 'Construction',   role: 'Préfabrication',           prog: 'Génie mécanique' },
  { pole: 'Construction',   role: 'Logistique matériaux',     prog: 'Génie de la construction' },
  { pole: 'Communications', role: 'Responsable comm.',        prog: 'Génie électrique' },
  { pole: 'Communications', role: 'Médias & partenariats',    prog: 'Génie logiciel' },
];

function EquipeHero() {
  return (
    <section className="section--tight" style={{ paddingTop: 56 }}>
      <div className="wrap">
        <Photo label="Photo de groupe — Gala IceBox 2025" hint="grande image pleine largeur"
               style={{ aspectRatio: '21/9', borderRadius: 18 }} />
      </div>
    </section>
  );
}

function EquipeIntro() {
  return (
    <section className="section--tight" style={{ paddingTop: 8 }}>
      <div className="wrap" style={{ maxWidth: 860 }}>
        <Eyebrow>L'équipe</Eyebrow>
        <h1 className="h-sec">Des étudiants comme les autres — qui passent leurs week-ends à bâtir.</h1>
        <div className="prose" style={{ fontSize: 18, color: 'var(--fg-2)' }}>
          <p>
            Derrière HABiTEK, il y a des étudiants comme les autres — sauf qu'ils passent leurs
            week-ends à construire des cabanes ultra-isolées au bord du fleuve. Des ingénieurs,
            des architectes en devenir, des passionnés de technologie et de durabilité qui croient
            qu'on peut faire mieux dans l'industrie de la construction.
          </p>
          <p>
            Notre équipe est multidisciplinaire : génie de la construction, génie mécanique du
            bâtiment, génie électrique, et plus encore. Ce mélange de perspectives, c'est notre
            plus grande force.
          </p>
        </div>
      </div>
    </section>
  );
}

function TeamGrid() {
  const [pole, setPole] = React.useState('Tous');
  const list = pole === 'Tous' ? TEAM : TEAM.filter(m => m.pole === pole);
  const chip = (active) => ({
    fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 13, letterSpacing: '0.04em',
    padding: '10px 16px', borderRadius: 999, cursor: 'pointer',
    border: active ? '0' : '1.5px solid var(--border-strong)',
    background: active ? 'var(--habitek-ink)' : '#fff',
    color: active ? '#fff' : 'var(--habitek-graphite)',
    textTransform: 'uppercase',
  });
  return (
    <section className="section" style={{ paddingTop: 24 }}>
      <div className="wrap">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
          {POLES.map(p => (
            <button key={p} style={chip(p === pole)} onClick={() => setPole(p)}>{p}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {list.map((m, i) => (
            <article key={i} className="card card--hover">
              <Photo label="Photo" style={{ aspectRatio: '1', border: 0, borderRadius: 0 }} />
              <div style={{ padding: '16px 18px 20px' }}>
                <div className="display" style={{ fontSize: 22, color: 'var(--habitek-ink)' }}>Prénom N.</div>
                <div style={{ fontWeight: 700, color: 'var(--habitek-red)', fontSize: 14, marginTop: 4 }}>{m.role}</div>
                <div className="muted" style={{ fontSize: 13.5, marginTop: 3 }}>{m.prog}</div>
                <div style={{ marginTop: 10, display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--fg-3)', background: 'var(--warm-panel)', padding: '4px 9px', borderRadius: 6 }}>{m.pole}</div>
              </div>
            </article>
          ))}
        </div>
        <p className="flag" style={{ marginTop: 24 }}>Maquette : prénoms, photos et rôles exacts à fournir par le club.</p>
      </div>
    </section>
  );
}

function PageEquipe() {
  return (
    <>
      <Nav active="equipe.html" />
      <EquipeHero />
      <EquipeIntro />
      <TeamGrid />
      <SiteFooter />
    </>
  );
}
window.PageEquipe = PageEquipe;
