/* Page — ICEBOX 2026 · tableau de bord en direct (capteurs)
   Comparatif Cabane Novoclimat vs Cabane Passivhaus.
   Données simulées de façon illustrative jusqu'au branchement du flux réel des capteurs. */

const COL = {
  ext:    '#76766F',          // extérieur — gris, trait pointillé
  novo:   '#2A6FA8',          // cabane Novoclimat — bleu
  passiv: 'var(--habitek-red)'// cabane Passivhaus — rouge HABiTEK
};

const N_POINTS = 49;          // 24 h à pas de 30 min
const TICK_MS = 2500;         // cadence de rafraîchissement (démo)

/* ---- Modèles physiques (jour d'été type, Montréal) ---- */
function modelTemp(hod, key, noise) {
  const w = (h, p) => Math.cos((hod - p) * Math.PI / 12);
  let v;
  if (key === 'ext')    v = 27 + 6.0 * w(hod, 15);
  else if (key === 'novo')   v = 25 + 2.6 * w(hod, 16);
  else /* passiv */          v = 22 + 1.0 * w(hod, 17);
  return v + noise;
}
function modelHum(hod, key, noise) {
  const w = Math.cos((hod - 15) * Math.PI / 12);
  let v;
  if (key === 'ext')    v = 62 - 16 * w;
  else if (key === 'novo')   v = 55 - 5 * w;
  else /* passiv */          v = 48 - 3 * w;
  return v + noise;
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function seedSeries(model, lo, hi) {
  const now = new Date();
  const cur = now.getHours() + now.getMinutes() / 60;
  const keys = ['ext', 'novo', 'passiv'];
  const out = { ext: [], novo: [], passiv: [] };
  for (let i = 0; i < N_POINTS; i++) {
    const hod = ((cur - (N_POINTS - 1 - i) * 0.5) % 24 + 24) % 24;
    keys.forEach(k => {
      const det = Math.sin(i * 1.3 + (k === 'novo' ? 1 : k === 'passiv' ? 2 : 0)) * (k === 'ext' ? 0.7 : 0.35);
      out[k].push(clamp(model(hod, k, det), lo, hi));
    });
  }
  return { data: out, clock: cur };
}

/* ---- SVG multi-line chart ---- */
function LineChart({ data, yMin, yMax, yStep, unit, fmt }) {
  const W = 840, H = 360, PADL = 50, PADR = 20, PADT = 20, PADB = 38;
  const series = [
    { key: 'ext',    label: 'Extérieur',          color: COL.ext,    dash: true },
    { key: 'novo',   label: 'Cabane Novoclimat',  color: COL.novo },
    { key: 'passiv', label: 'Cabane Passivhaus',  color: COL.passiv },
  ];
  const n = data.ext.length;
  const X = i => PADL + (i / (n - 1)) * (W - PADL - PADR);
  const Y = v => PADT + (1 - (v - yMin) / (yMax - yMin)) * (H - PADT - PADB);

  const ticks = [];
  for (let v = yMin; v <= yMax + 0.001; v += yStep) ticks.push(v);
  const xTicks = [
    { i: 0, label: '−24 h' }, { i: (n - 1) * 0.25, label: '−18 h' },
    { i: (n - 1) * 0.5, label: '−12 h' }, { i: (n - 1) * 0.75, label: '−6 h' },
    { i: n - 1, label: 'maintenant' },
  ];

  return (
    <svg className="chart-svg" viewBox={`0 0 ${W} ${H}`} role="img"
         aria-label={`Graphique comparatif (${unit})`}>
      {/* gridlines + y labels */}
      {ticks.map(v => (
        <g key={v}>
          <line x1={PADL} y1={Y(v)} x2={W - PADR} y2={Y(v)} stroke="var(--border-subtle)" strokeWidth="1" />
          <text x={PADL - 10} y={Y(v) + 4} textAnchor="end" fontSize="12" fill="var(--fg-3)">{v}</text>
        </g>
      ))}
      {/* x labels */}
      {xTicks.map(t => (
        <text key={t.label} x={X(t.i)} y={H - 12}
              textAnchor={t.i === 0 ? 'start' : t.i === n - 1 ? 'end' : 'middle'}
              fontSize="12" fill="var(--fg-3)">{t.label}</text>
      ))}
      {/* unit */}
      <text x={PADL - 10} y={PADT - 6} textAnchor="end" fontSize="11" fill="var(--fg-3)">{unit}</text>
      {/* series */}
      {series.map(s => {
        const pts = data[s.key].map((v, i) => `${X(i)},${Y(v)}`).join(' ');
        const last = data[s.key][n - 1];
        return (
          <g key={s.key}>
            <polyline points={pts} fill="none" stroke={s.color} strokeWidth={s.key === 'passiv' ? 3.2 : 2.4}
                      strokeLinejoin="round" strokeLinecap="round"
                      strokeDasharray={s.dash ? '7 6' : undefined} opacity={s.dash ? 0.9 : 1} />
            <circle className="chart-pulse" cx={X(n - 1)} cy={Y(last)} r="8" fill={s.color} />
            <circle cx={X(n - 1)} cy={Y(last)} r="4.5" fill={s.color} stroke="#fff" strokeWidth="2" />
          </g>
        );
      })}
    </svg>
  );
}

function ChartLegend() {
  return (
    <div className="chart-legend">
      <span className="lg" style={{ color: COL.ext }}><i className="dash" style={{ background: 'none', color: COL.ext }} />Extérieur</span>
      <span className="lg"><i style={{ background: COL.novo }} />Cabane Novoclimat</span>
      <span className="lg"><i style={{ background: COL.passiv }} />Cabane Passivhaus</span>
    </div>
  );
}

/* ---- Live data hook ---- */
function useLiveSensors() {
  const [temp, setTemp] = React.useState(() => seedSeries(modelTemp, 16, 38));
  const [hum,  setHum]  = React.useState(() => seedSeries(modelHum, 35, 92));
  const [ago,  setAgo]  = React.useState(0);

  React.useEffect(() => {
    const keys = ['ext', 'novo', 'passiv'];
    const push = (prev, model, lo, hi) => {
      const clock = (prev.clock + 0.5) % 24;
      const data = {};
      keys.forEach(k => {
        const noise = (Math.random() - 0.5) * (k === 'ext' ? 1.6 : 0.8);
        data[k] = [...prev.data[k].slice(1), clamp(model(clock, k, noise), lo, hi)];
      });
      return { data, clock };
    };
    const id = setInterval(() => {
      setTemp(p => push(p, modelTemp, 16, 38));
      setHum(p  => push(p, modelHum, 35, 92));
      setAgo(0);
    }, TICK_MS);
    const tick = setInterval(() => setAgo(a => a + 1), 1000);
    return () => { clearInterval(id); clearInterval(tick); };
  }, []);

  return { temp, hum, ago };
}

const lastOf = s => s[s.length - 1];

/* ---- Hero ---- */
function LiveHero({ ago }) {
  return (
    <section style={{ position: 'relative', background: 'var(--habitek-ink)', color: '#fff', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', right: -120, top: -120, width: 360, height: 360, borderRadius: '50%', background: 'var(--habitek-red)', opacity: 0.85 }} />
      <div style={{ position: 'absolute', right: 64, top: 66, width: 18, height: 18, borderRadius: '50%', background: 'var(--habitek-yellow)', boxShadow: '0 0 30px rgba(245,197,24,.6)' }} />
      <div className="wrap" style={{ position: 'relative', padding: '92px 32px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
          <span className="live-badge"><span className="live-dot" />En direct</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
            mise à jour il y a {ago}s
          </span>
        </div>
        <Eyebrow light>ICEBOX 2026 · Capteurs en temps réel</Eyebrow>
        <h1 className="display" style={{ color: '#fff', fontSize: 'clamp(40px, 5.6vw, 84px)', maxWidth: '16ch' }}>
          Deux cabanes, <span style={{ color: 'var(--habitek-yellow)' }}>une même chaleur</span> dehors.
        </h1>
        <p style={{ fontSize: 'clamp(17px,1.6vw,20px)', lineHeight: 1.6, color: 'rgba(255,255,255,0.84)', maxWidth: '64ch', margin: '26px 0 0' }}>
          On a instrumenté deux cabanes — une construite au standard <b style={{ color: '#fff' }}>Novoclimat</b>,
          l'autre au standard <b style={{ color: '#fff' }}>Passivhaus</b> — et on mesure tout, en continu.
          Voici ce que nos capteurs envoient en ce moment même.
        </p>
      </div>
    </section>
  );
}

/* ---- Identité des deux cabanes ---- */
function CabinsIntro() {
  const cabins = [
    { name: 'Cabane Novoclimat', color: COL.novo, std: 'Standard québécois reconnu', d: "Une enveloppe efficace et certifiée, représentative d'une construction neuve performante au Québec." },
    { name: 'Cabane Passivhaus', color: COL.passiv, std: 'Le standard le plus exigeant', d: "Isolation extrême, étanchéité à l'air et ventilation contrôlée — notre référence haute performance." },
  ];
  return (
    <section className="section--tight" style={{ paddingTop: 64 }}>
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
          {cabins.map(c => (
            <div key={c.name} className="card" style={{ padding: '28px 30px', borderTop: `5px solid ${c.color}` }}>
              <div className="cabin-key" style={{ marginBottom: 12 }}><i style={{ background: c.color }} />{c.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.06em', textTransform: 'uppercase', color: c.color, marginBottom: 12 }}>{c.std}</div>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: 'var(--fg-2)' }}>{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Bandeau « maintenant » ---- */
function NowMetric({ label, temp, hum }) {
  return (
    <div style={{ display: 'flex', gap: 28 }}>
      <div>
        <div className="now-metric"><span className="v">{temp.toFixed(1)}</span><span className="u">°C</span></div>
        <div className="now-sub">Température</div>
      </div>
      <div>
        <div className="now-metric"><span className="v">{Math.round(hum)}</span><span className="u">% HR</span></div>
        <div className="now-sub">Humidité relative</div>
      </div>
    </div>
  );
}

function NowStrip({ temp, hum }) {
  return (
    <section className="section--tight">
      <div className="wrap">
        <div className="now-grid">
          <div className="now-card now-card--ext">
            <div className="now-card__hd"><span style={{ fontSize: 20 }}>🌤️</span><b>Extérieur</b></div>
            <NowMetric temp={lastOf(temp.data.ext)} hum={lastOf(hum.data.ext)} />
          </div>
          <div className="now-card" style={{ borderTop: `4px solid ${COL.novo}` }}>
            <div className="now-card__hd"><span className="cabin-key" style={{ fontSize: 13, letterSpacing: '.08em', textTransform: 'uppercase' }}><i style={{ background: COL.novo }} />Novoclimat · intérieur</span></div>
            <NowMetric temp={lastOf(temp.data.novo)} hum={lastOf(hum.data.novo)} />
          </div>
          <div className="now-card" style={{ borderTop: `4px solid ${COL.passiv}` }}>
            <div className="now-card__hd"><span className="cabin-key" style={{ fontSize: 13, letterSpacing: '.08em', textTransform: 'uppercase' }}><i style={{ background: COL.passiv }} />Passivhaus · intérieur</span></div>
            <NowMetric temp={lastOf(temp.data.passiv)} hum={lastOf(hum.data.passiv)} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Graphiques ---- */
function ChartSection({ eyebrow, title, intro, data, yMin, yMax, yStep, unit }) {
  return (
    <section className="section--tight">
      <div className="wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="h-sec" style={{ marginBottom: 12 }}>{title}</h2>
        <p className="lead" style={{ marginBottom: 26 }}>{intro}</p>
        <div className="chart-card">
          <ChartLegend />
          <LineChart data={data} yMin={yMin} yMax={yMax} yStep={yStep} unit={unit} />
        </div>
      </div>
    </section>
  );
}

/* ---- Constat comparatif (calculé en direct) ---- */
function Insight({ temp, hum }) {
  const dT = (lastOf(temp.data.novo) - lastOf(temp.data.passiv));
  const dH = (lastOf(hum.data.novo) - lastOf(hum.data.passiv));
  return (
    <section className="section">
      <div className="wrap">
        <aside className="infobox infobox--yellow" style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 38, lineHeight: 1 }}>📊</span>
          <div style={{ flex: 1, minWidth: 260 }}>
            <h3 className="display" style={{ fontSize: 26, marginBottom: 10 }}>Ce que les courbes racontent</h3>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: 'var(--habitek-graphite)' }}>
              En ce moment, la cabane <b>Passivhaus</b> est environ <b style={{ color: 'var(--habitek-red)' }}>{Math.abs(dT).toFixed(1)} °C</b> plus
              {dT >= 0 ? ' fraîche' : ' chaude'} que la <b>Novoclimat</b>, avec <b style={{ color: 'var(--habitek-red)' }}>{Math.abs(Math.round(dH))} points</b> d'humidité
              {dH >= 0 ? ' de moins' : ' de plus'}. Pendant que la température extérieure grimpe et redescend au fil
              de la journée, l'intérieur de la Passivhaus reste nettement plus stable — c'est tout l'intérêt d'une enveloppe ultra-performante.
            </p>
          </div>
        </aside>
        <p className="flag" style={{ marginTop: 22 }}>
          Données simulées à des fins de démonstration — à remplacer par le flux réel des capteurs des deux cabanes.
        </p>
      </div>
    </section>
  );
}

function PageIceBoxLive() {
  const { temp, hum, ago } = useLiveSensors();
  return (
    <>
      <Nav active="icebox-2026.html" />
      <LiveHero ago={ago} />
      <CabinsIntro />
      <NowStrip temp={temp} hum={hum} />
      <ChartSection
        eyebrow="Température" title="Température — intérieur vs extérieur"
        intro="La courbe extérieure oscille avec la météo. Les deux cabanes, elles, encaissent la chaleur très différemment."
        data={temp.data} yMin={18} yMax={36} yStep={3} unit="°C" />
      <ChartSection
        eyebrow="Humidité relative" title="Humidité relative — les trois sondes"
        intro="Une humidité maîtrisée, c'est un air plus sain et moins de risque de condensation dans les murs."
        data={hum.data} yMin={40} yMax={90} yStep={10} unit="% HR" />
      <Insight temp={temp} hum={hum} />
      <SiteFooter />
    </>
  );
}
window.PageIceBoxLive = PageIceBoxLive;
