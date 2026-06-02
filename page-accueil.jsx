/* Page 1 — Accueil */

function HeroAccueil() {
  return (
    <section style={{ position: 'relative', background: 'var(--habitek-ink)', color: '#fff', overflow: 'hidden' }}>
      <Photo label="Visuel plein écran"
             hint="Cabane au Vieux-Port / équipe en action (été 2025)"
             className="hero-photo"
             style={{ position: 'absolute', inset: 0, border: 0, borderRadius: 0, opacity: 0.55 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg, rgba(20,20,20,0.92) 0 42%, rgba(20,20,20,0.45) 100%)' }} />
      <div style={{ position: 'absolute', right: -90, top: -90, width: 360, height: 360, borderRadius: '50%', background: 'var(--habitek-red)', opacity: 0.85 }} />
      <div style={{ position: 'absolute', right: 70, top: 56, width: 20, height: 20, borderRadius: '50%', background: 'var(--habitek-yellow)', boxShadow: '0 0 30px rgba(245,197,24,.6)' }} />

      <div className="wrap" style={{ position: 'relative', padding: '108px 32px 100px' }}>
        <Eyebrow light>Club étudiant · ÉTS Montréal</Eyebrow>
        <h1 className="display" style={{ color: '#fff', fontSize: 'clamp(44px, 6.5vw, 92px)', maxWidth: 16 + 'ch' }}>
          Et si on construisait <span style={{ color: 'var(--habitek-yellow)' }}>mieux</span>, dès aujourd'hui&nbsp;?
        </h1>
        <p style={{ fontSize: 'clamp(17px,1.7vw,21px)', lineHeight: 1.6, color: 'rgba(255,255,255,0.84)', maxWidth: '58ch', margin: '28px 0 36px' }}>
          HABiTEK est un club étudiant de l'ÉTS qui repense la façon dont on conçoit et
          construit les bâtiments — pour qu'ils consomment moins, durent plus longtemps
          et soient meilleurs pour la planète.
        </p>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <a className="btn btn--primary" href="#mission">Découvrir notre mission</a>
          <a className="btn btn--ghost-light" href="contact.html#commanditaire">Soutenir le club</a>
        </div>
      </div>
    </section>
  );
}

function APropos() {
  return (
    <section className="section" id="mission">
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 56, alignItems: 'start' }}>
        <div>
          <Eyebrow>À propos</Eyebrow>
          <h2 className="h-sec">Imaginez une maison qui n'a presque pas besoin de chauffage.</h2>
          <div className="prose" style={{ fontSize: 18, color: 'var(--fg-2)' }}>
            <p>
              Une maison si bien isolée qu'elle se passe presque de chauffage l'hiver et de
              climatisation l'été. C'est ça, le standard <b style={{ color: 'var(--habitek-ink)' }}>Passivhaus</b> —
              et c'est ce qu'on s'efforce de démocratiser au Québec.
            </p>
            <p>
              HABiTEK réunit des étudiantes et étudiants en génie de la construction, en génie
              mécanique, en architecture et dans bien d'autres disciplines, autour d'un objectif
              commun : <b style={{ color: 'var(--habitek-ink)' }}>concevoir, construire et tester</b> des
              bâtiments à très haute efficacité énergétique.
            </p>
            <p>
              Concrètement&nbsp;? On participe à des compétitions, on construit de vrais
              prototypes, et on travaille aux côtés de professionnels de l'industrie pour
              apprendre en faisant — et contribuer à changer les pratiques de construction au Québec.
            </p>
          </div>
        </div>
        <PassivhausBox />
      </div>
    </section>
  );
}

function PassivhausBox() {
  return (
    <aside className="infobox" style={{ borderRadius: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <span style={{ fontSize: 30, lineHeight: 1 }}>🏠</span>
        <h3 className="display" style={{ fontSize: 26 }}>C'est quoi le Passivhaus&nbsp;?</h3>
      </div>
      <p style={{ margin: '0 0 18px', fontSize: 16, lineHeight: 1.6, color: 'var(--fg-2)' }}>
        Le standard <b style={{ color: 'var(--habitek-ink)' }}>Passivhaus</b> (ou « maison passive ») vise à
        réduire drastiquement la consommation d'énergie d'un bâtiment — jusqu'à
        <b style={{ color: 'var(--habitek-red)' }}> 90 % moins d'énergie</b> pour le chauffage qu'un bâtiment conventionnel.
      </p>
      <div style={{ display: 'grid', gap: 10 }}>
        {[
          ['Isolation très performante', 'des murs qui gardent la chaleur'],
          ['Enveloppe hermétique', "aucune fuite d'air"],
          ['Fenêtres triple vitrage', '3 couches de verre + gaz isolant'],
          ['Ventilation contrôlée', "de l'air frais sans gaspiller la chaleur"],
        ].map(([t, d]) => (
          <div key={t} style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
            <span className="orbit-sep"><i /></span>
            <span style={{ fontSize: 15 }}><b style={{ color: 'var(--habitek-ink)' }}>{t}</b> — {d}</span>
          </div>
        ))}
      </div>
      <p style={{ margin: '18px 0 0', fontSize: 14, fontStyle: 'italic', color: 'var(--fg-3)' }}>
        Pas de magie — juste de l'ingénierie intelligente.
      </p>
    </aside>
  );
}

function ChiffresCles() {
  const stats = [
    { icon: '🏆', big: '1ᵉʳ', label: 'Trophée Ice Box Challenge Montréal 2025' },
    { icon: '🧊', big: '300 kg', label: 'de glace préservés en pleine canicule, sans climatisation, pendant 20 jours' },
    { icon: '🌱', big: 'Zéro', label: 'système de refroidissement — juste une enveloppe bien conçue' },
  ];
  return (
    <section className="section" style={{ background: 'var(--habitek-ink)', color: '#fff' }}>
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {stats.map(s => (
            <div key={s.label} style={{ borderLeft: '3px solid var(--habitek-red)', paddingLeft: 22 }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
              <div className="display" style={{ color: 'var(--habitek-yellow)', fontSize: 'clamp(40px,5vw,68px)' }}>{s.big}</div>
              <p style={{ margin: '10px 0 0', fontSize: 16, lineHeight: 1.5, color: 'rgba(255,255,255,0.78)' }}>{s.label}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 44 }}>
          <a className="btn btn--primary" href="icebox.html">Comment on a fait ça →</a>
        </div>
      </div>
    </section>
  );
}

function RevuePresse() {
  const press = [
    { src: 'La Presse',             type: 'Article',  verb: "Lire l'article",  date: '2 août 2025',
      title: 'De la glace conservée pendant 20 jours sans refroidissement',
      url: 'https://www.lapresse.ca/actualites/environnement/2025-08-02/ice-box-challenge/de-la-glace-conservee-pendant-20-jours-sans-refroidissement.php' },
    { src: 'Radio-Canada · Le 15-18', type: 'Radio',  verb: "Écouter l'entrevue",
      title: 'Ice Box Challenge : entrevue avec Sébastien Jacquet, chargé de cours à l’ÉTS',
      url: 'https://ici.radio-canada.ca/ohdio/premiere/emissions/le-15-18/segments/rattrapage/2118762/ice-box-challenge-entrevue-avec-sebastien-jacquet-charge-cours-a-ets' },
    { src: 'Le Journal de Montréal', type: 'Article', verb: "Lire l'article", date: '24 juil. 2025',
      title: "Un concours d'idées d'isolation à Montréal",
      url: 'https://www.journaldemontreal.com/2025/07/24/un-concours-didees-disolation-a-montreal' },
    { src: 'Voir vert',             type: 'Article',  verb: "Lire l'article",
      title: 'Montréal accueille pour la première fois le Ice Box Challenge',
      url: 'https://www.voirvert.ca/nouvelles/rubriques/montreal-accueille-pour-la-premiere-fois-le-ice-box-challenge' },
    { src: 'Voir vert',             type: 'Article',  verb: "Lire l'article",
      title: 'Les résultats du Ice Box Challenge dévoilés',
      url: 'https://www.voirvert.ca/nouvelles/actualites/les-resultats-du-ice-box-challenge-devoiles' },
    { src: 'YouTube',               type: 'Vidéo',    verb: 'Regarder la vidéo',
      title: 'Reportage vidéo — Ice Box Challenge Montréal 2025',
      url: 'https://www.youtube.com/watch?v=4k0aRr559f4' },
    { src: 'Cadwork',               type: 'Projet',   verb: 'Voir le projet',
      title: 'Ice Box Challenge Montréal 2025',
      url: 'https://cms.cadwork.ca/en/projects/ice-box-challenge-montreal-2025/' },
  ];
  const TYPE_COLOR = { Radio: '#1B3A5B', Vidéo: '#C8102E', Projet: '#1F7A4D', Article: 'var(--habitek-ink)' };
  return (
    <section className="section">
      <div className="wrap">
        <div className="center" style={{ maxWidth: 640, margin: '0 auto 48px' }}>
          <Eyebrow>Revue de presse</Eyebrow>
          <h2 className="h-sec">Notre travail a été remarqué</h2>
          <p className="lead" style={{ margin: '0 auto' }}>Voici ce que les médias ont dit de nous.</p>
        </div>
        <div className="press-grid">
          {press.map((p, i) => (
            <a key={i} className="press-card" href={p.url} target="_blank" rel="noopener noreferrer">
              <div className="press-card__top">
                <span className="press-type" style={{ color: TYPE_COLOR[p.type] || 'var(--habitek-ink)' }}>{p.type}</span>
                {p.date && <span className="press-date">{p.date}</span>}
              </div>
              <div className="press-src">{p.src}</div>
              <h3 className="press-title">{p.title}</h3>
              <span className="press-verb">{p.verb}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H9M17 7v8"/></svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Galerie() {
  const CATS = ['Tout', 'Chantier & construction', 'Ice Box Challenge 2025', 'Galas & événements', 'Vie du club'];
  const [cat, setCat] = React.useState('Tout');
  /* Layout-only placeholders; real photos to be supplied by the club. */
  const SHOTS = [
    { cat: 'Chantier & construction', cls: 'wide', hint: 'préfabrication en atelier' },
    { cat: 'Ice Box Challenge 2025', cls: 'tall', hint: 'la cabane au Vieux-Port' },
    { cat: 'Vie du club', cls: '', hint: 'réunion d\u2019équipe' },
    { cat: 'Galas & événements', cls: '', hint: 'remise du trophée' },
    { cat: 'Chantier & construction', cls: '', hint: 'pose de l\u2019isolation' },
    { cat: 'Ice Box Challenge 2025', cls: 'wide', hint: 'montage de la structure' },
    { cat: 'Galas & événements', cls: '', hint: 'Gala IceBox 2025' },
    { cat: 'Vie du club', cls: '', hint: 'sur le terrain' },
  ];
  const list = cat === 'Tout' ? SHOTS : SHOTS.filter(s => s.cat === cat);
  return (
    <section className="section" style={{ background: 'var(--warm-panel)' }}>
      <div className="wrap">
        <div className="center" style={{ maxWidth: 640, margin: '0 auto 36px' }}>
          <Eyebrow>Galerie</Eyebrow>
          <h2 className="h-sec">HABiTEK en action</h2>
          <p className="lead" style={{ margin: '0 auto' }}>
            Des images valent mieux que de longs discours — sur les chantiers, en compétition, et entre coéquipiers.
          </p>
        </div>
        <div className="chip-row">
          {CATS.map(c => (
            <button key={c} className={"chip" + (c === cat ? " is-active" : "")} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="gal-grid">
          {list.map((s, i) => (
            <Photo key={i} className={s.cls} label="Photo" hint={s.hint} style={{ height: '100%' }} />
          ))}
        </div>
        <p className="flag" style={{ marginTop: 22 }}>Maquette : photos réelles à fournir par le club, classées par catégorie.</p>
      </div>
    </section>
  );
}

function PageAccueil() {
  return (
    <>
      <Nav active="index.html" />
      <HeroAccueil />
      <APropos />
      <ChiffresCles />
      <RevuePresse />
      <Galerie />
      <SiteFooter />
    </>
  );
}
window.PageAccueil = PageAccueil;
