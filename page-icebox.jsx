/* Page 4 — La cabane & le Ice Box Challenge */

/* Illustrative 20-day dataset (Montréal, 10–30 juil. 2025).
   Flagged as illustrative until the club shares real logs. */
const ICE_DAYS = [
  { d: 1,  t: 26, melt: 18 }, { d: 2,  t: 28, melt: 22 }, { d: 3,  t: 31, melt: 30 },
  { d: 4,  t: 33, melt: 34 }, { d: 5,  t: 30, melt: 27 }, { d: 6,  t: 27, melt: 21 },
  { d: 7,  t: 25, melt: 17 }, { d: 8,  t: 29, melt: 24 }, { d: 9,  t: 32, melt: 31 },
  { d: 10, t: 34, melt: 36 }, { d: 11, t: 33, melt: 33 }, { d: 12, t: 30, melt: 26 },
  { d: 13, t: 28, melt: 22 }, { d: 14, t: 26, melt: 19 }, { d: 15, t: 29, melt: 24 },
  { d: 16, t: 31, melt: 28 }, { d: 17, t: 30, melt: 26 }, { d: 18, t: 27, melt: 20 },
  { d: 19, t: 25, melt: 16 }, { d: 20, t: 24, melt: 14 },
];

function IceHero() {
  return (
    <section style={{ position: 'relative', background: 'var(--habitek-ink)', color: '#fff', overflow: 'hidden' }}>
      <Photo label="La cabane au Vieux-Port" hint="photo grand format de la structure"
             style={{ position: 'absolute', inset: 0, border: 0, borderRadius: 0, opacity: 0.5 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,20,20,0.6) 0%, rgba(20,20,20,0.9) 100%)' }} />
      <div className="wrap" style={{ position: 'relative', padding: '104px 32px 92px' }}>
        <div style={{ marginBottom: 22 }}><a className="backlink" href="competitions.html">← Toutes les compétitions</a></div>
        <Eyebrow light>Ice Box Challenge · Montréal 2025</Eyebrow>
        <h1 className="display" style={{ color: '#fff', fontSize: 'clamp(38px, 5.4vw, 78px)', maxWidth: '18ch' }}>
          Comment garder une tonne de glace sans frigo pendant <span style={{ color: 'var(--habitek-yellow)' }}>20 jours</span>&nbsp;?
        </h1>
        <p style={{ fontSize: 'clamp(17px,1.6vw,20px)', lineHeight: 1.6, color: 'rgba(255,255,255,0.84)', maxWidth: '64ch', margin: '26px 0 0' }}>
          C'est le défi qu'on s'est lancé à l'été 2025.
        </p>
      </div>
    </section>
  );
}

function IceIntro() {
  return (
    <section className="section">
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 56, alignItems: 'center' }}>
        <div className="prose" style={{ fontSize: 18, color: 'var(--fg-2)' }}>
          <p>
            Le <b style={{ color: 'var(--habitek-ink)' }}>Ice Box Challenge</b> est une compétition
            internationale : construire une petite structure capable de conserver un bloc de glace
            d'une tonne le plus longtemps possible — en plein été, en plein air, et
            <b style={{ color: 'var(--habitek-ink)' }}> sans aucun système de refroidissement</b>.
            La clé&nbsp;? Une enveloppe thermique conçue selon les principes du Passivhaus.
          </p>
          <p>
            Montréal accueillait pour la toute première fois cette compétition en Amérique du
            Nord, au <b style={{ color: 'var(--habitek-ink)' }}>Vieux-Port, du 10 au 30 juillet 2025</b>.
            HABiTEK a affronté l'équipe CryoCubs de l'Université Concordia — et on a remporté le trophée.
          </p>
        </div>
        <Photo label="Vue de la cabane" hint="installation au Vieux-Port" style={{ aspectRatio: '4/3' }} />
      </div>
    </section>
  );
}

function Pourquoi() {
  return (
    <section className="section--tight">
      <div className="wrap">
        <aside className="infobox infobox--yellow" style={{ display: 'flex', gap: 22, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 38, lineHeight: 1 }}>🌡️</span>
          <div>
            <h3 className="display" style={{ fontSize: 24, marginBottom: 10 }}>Pourquoi c'est important&nbsp;?</h3>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: 'var(--habitek-graphite)' }}>
              Les bâtiments représentent près de <b>40 % de la consommation d'énergie mondiale</b>.
              Mieux isoler, c'est moins chauffer, moins climatiser — et donc moins émettre de gaz à
              effet de serre. Le Ice Box Challenge rend cette réalité visible et concrète pour tout le monde.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Gauge() {
  const start = 800, kept = 300;
  const pct = Math.round((kept / start) * 100);
  return (
    <section className="section" style={{ background: 'var(--warm-panel)' }}>
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 56, alignItems: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 230, height: 230 }}>
            <svg viewBox="0 0 120 120" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              <circle cx="60" cy="60" r="52" fill="none" stroke="#fff" strokeWidth="14" />
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--habitek-red)" strokeWidth="14"
                      strokeLinecap="round" strokeDasharray={`${(pct/100)*2*Math.PI*52} ${2*Math.PI*52}`} />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div className="display" style={{ fontSize: 46 }}>{kept}<span style={{ fontSize: 20 }}> kg</span></div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-3)' }}>préservés / {start} kg</div>
            </div>
          </div>
        </div>
        <div>
          <Eyebrow>Le résultat</Eyebrow>
          <h2 className="h-sec" style={{ marginBottom: 16 }}>300 kg de glace, toujours là après 20 jours</h2>
          <p className="lead">
            Sur <b style={{ color: 'var(--habitek-ink)' }}>800 kg</b> au départ, il restait encore
            <b style={{ color: 'var(--habitek-red)' }}> 300 kg</b> à la fin de la compétition. C'est comme
            si votre cube de glace avait survécu à 20 jours de canicule dans votre cour — sans frigo,
            sans climatiseur.
          </p>
        </div>
      </div>
    </section>
  );
}

const LAYERS = [
  { c: '#3E7B4F', t: 'Toit végétal', d: 'absorbe la chaleur du soleil avant qu\u2019elle n\u2019entre' },
  { c: '#C9963F', t: 'Ouate de cellulose (14 po)', d: 'comme une grosse doudoune pour la cabane' },
  { c: '#B61F2A', t: 'Membrane hermétique SIGA', d: 'aucune fuite d\u2019air, aucun pont thermique' },
  { c: '#2A6FA8', t: 'Fenêtre triple vitrage (argon)', d: '3 couches de verre + un gaz isolant entre chaque' },
];

function CrossSection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="center" style={{ maxWidth: 680, margin: '0 auto 44px' }}>
          <Eyebrow>En coupe</Eyebrow>
          <h2 className="h-sec">Qu'est-ce qui rend l'enveloppe si performante&nbsp;?</h2>
          <p className="lead" style={{ margin: '0 auto' }}>Quatre couches qui travaillent ensemble, expliquées simplement.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 40, alignItems: 'center' }}>
          {/* stacked diagram */}
          <div style={{ display: 'flex', flexDirection: 'column', borderRadius: 16, overflow: 'hidden', border: '2px solid var(--habitek-ink)' }}>
            {LAYERS.map((l, i) => (
              <div key={l.t} style={{ background: l.c, color: '#fff', padding: '20px 22px', display: 'flex', alignItems: 'center', gap: 14, minHeight: 78 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, opacity: 0.85, minWidth: 26 }}>0{i+1}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 19, textTransform: 'uppercase', letterSpacing: '-0.01em' }}>{l.t}</span>
              </div>
            ))}
            <div style={{ background: 'var(--habitek-ink)', color: 'rgba(255,255,255,0.7)', padding: '14px 22px', fontFamily: 'var(--font-mono)', fontSize: 12, textAlign: 'center' }}>
              ❄️ bloc de glace · 1 tonne au départ
            </div>
          </div>
          {/* explanations */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {LAYERS.map(l => (
              <div key={l.t} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ width: 16, height: 16, borderRadius: 4, background: l.c, flexShrink: 0, marginTop: 4 }} />
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--habitek-ink)', fontSize: 17 }}>{l.t}</div>
                  <div style={{ color: 'var(--fg-2)', fontSize: 15.5, lineHeight: 1.5 }}>{l.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const maxT = 36, maxMelt = 40;
  return (
    <section className="section" style={{ background: 'var(--habitek-ink)', color: '#fff' }}>
      <div className="wrap">
        <Eyebrow light>Jour après jour</Eyebrow>
        <h2 className="h-sec" style={{ color: '#fff' }}>20 jours de canicule, suivis de près</h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.7)', maxWidth: '60ch', margin: '0 0 36px' }}>
          Chaque barre = la fonte quotidienne (kg). La ligne = la température extérieure (°C).
        </p>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 'clamp(3px,0.8vw,10px)', height: 230, position: 'relative', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: 0 }}>
          {ICE_DAYS.map(day => (
            <div key={day.d} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%', position: 'relative' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--habitek-yellow)', marginBottom: 4 }}>{day.t}°</span>
              <div title={`Jour ${day.d} · ${day.melt} kg · ${day.t}°C`}
                   style={{ width: '100%', maxWidth: 26, height: `${(day.melt/maxMelt)*150}px`, background: 'linear-gradient(180deg, var(--habitek-red-soft), var(--habitek-red))', borderRadius: '4px 4px 0 0' }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 'clamp(3px,0.8vw,10px)', marginTop: 8 }}>
          {ICE_DAYS.map(day => (
            <div key={day.d} style={{ flex: 1, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(255,255,255,0.45)' }}>{day.d}</div>
          ))}
        </div>
        <p className="flag" style={{ marginTop: 22, background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}>
          Données illustratives — à remplacer par les relevés réels du club.
        </p>
      </div>
    </section>
  );
}

function Comparatif() {
  const rows = [
    { label: 'Maison standard', val: 100, color: 'var(--gray-400)', note: '100 % — référence chauffage' },
    { label: 'Enveloppe Passivhaus', val: 10, color: 'var(--habitek-red)', note: 'jusqu\u2019à 90 % de moins' },
  ];
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 920 }}>
        <div className="center" style={{ marginBottom: 40 }}>
          <Eyebrow>Le contraste</Eyebrow>
          <h2 className="h-sec">Standard vs Passivhaus</h2>
          <p className="lead" style={{ margin: '0 auto' }}>Énergie nécessaire pour chauffer, à surface égale.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {rows.map(r => (
            <div key={r.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontWeight: 700, color: 'var(--habitek-ink)', fontSize: 17 }}>{r.label}</span>
                <span className="muted" style={{ fontSize: 14, fontFamily: 'var(--font-mono)' }}>{r.note}</span>
              </div>
              <div style={{ background: 'var(--warm-panel)', borderRadius: 10, height: 40, overflow: 'hidden' }}>
                <div style={{ width: `${r.val}%`, height: '100%', background: r.color, borderRadius: 10, transition: 'width .6s' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrophyBanner() {
  return (
    <section style={{ background: 'var(--habitek-red)', color: '#fff', padding: '64px 0' }}>
      <div className="wrap center">
        <div style={{ fontSize: 48, marginBottom: 12 }}>🏆</div>
        <h2 className="display" style={{ color: '#fff', fontSize: 'clamp(30px,4vw,52px)' }}>
          Récipiendaires du Trophée
        </h2>
        <p style={{ fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 18, letterSpacing: '0.04em', textTransform: 'uppercase', margin: '12px 0 0', color: 'rgba(255,255,255,0.9)' }}>
          Gala Ice Box Challenge Montréal 2025
        </p>
      </div>
    </section>
  );
}

function PageIceBox() {
  return (
    <>
      <Nav active="competitions.html" />
      <IceHero />
      <IceIntro />
      <Pourquoi />
      <Gauge />
      <CrossSection />
      <Timeline />
      <Comparatif />
      <TrophyBanner />
      <SiteFooter />
    </>
  );
}
window.PageIceBox = PageIceBox;
