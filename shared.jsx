/* Shared components + data for the HABiTEK site. Attached to window. */

const PAGES = [
  { href: 'index.html',         label: 'Accueil' },
  { href: 'competitions.html',  label: 'Compétitions' },
  { href: 'icebox-2026.html',   label: 'ICEBOX 2026' },
  { href: 'equipe.html',        label: "L'équipe" },
  { href: 'partenaires.html',   label: 'Partenaires' },
  { href: 'contact.html',       label: 'Nous joindre' },
];

function Nav({ active }) {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <a className="nav__brand" href="index.html" aria-label="HABiTEK — accueil">
          <img src="../../assets/logos/habitek-wordmark-color.png" alt="HABiTEK" />
        </a>
        <nav className={"nav__links" + (open ? " is-open" : "")}>
          {PAGES.map(p => (
            <a key={p.href} href={p.href}
               className={"nav__link" + (p.href === active ? " is-active" : "")}>
              {p.label}
            </a>
          ))}
        </nav>
        <div className="nav__cta-wrap">
          <a className="btn btn--primary" href="contact.html#commanditaire">Soutenir le club</a>
        </div>
        <button className="nav__burger" aria-label="Menu" onClick={() => setOpen(o => !o)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2.2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>
    </header>
  );
}

function Eyebrow({ children, light }) {
  return <div className={"eyebrow" + (light ? " eyebrow--light" : "")}>{children}</div>;
}

function Photo({ label, hint, style, className }) {
  return (
    <div className={"photo " + (className || "")} style={style}>
      <div className="photo__cap">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.6"/>
          <path d="M21 15l-5-5L5 21"/>
        </svg>
        <b>{label}</b>
        {hint && <span>{hint}</span>}
      </div>
    </div>
  );
}

function SiteFooter() {
  const col = { display: 'flex', flexDirection: 'column', gap: 11 };
  const h = { fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--habitek-yellow)', margin: '0 0 16px' };
  const lk = { fontFamily: 'var(--font-text)', fontSize: 15 };
  return (
    <footer className="foot">
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 44, marginBottom: 46, alignItems: 'start' }}>
          <div>
            <img src="../../assets/logos/habitek-mark-red.png" alt="" style={{ height: 60, marginBottom: 16 }} />
            <div style={{ fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--habitek-yellow)', marginBottom: 8 }}>
              Énergie · Performance · Innovation
            </div>
            <div className="display" style={{ fontSize: 30, color: '#fff', marginBottom: 16 }}>L'habitat repensé</div>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,0.62)', margin: 0, maxWidth: 360 }}>
              Club étudiant en sciences du bâtiment et technologies de la construction — École de technologie supérieure, Montréal.
            </p>
          </div>
          <div>
            <h6 style={h}>Naviguer</h6>
            <div style={col}>
              {PAGES.map(p => <a key={p.href} style={lk} href={p.href}>{p.label}</a>)}
            </div>
          </div>
          <div>
            <h6 style={h}>Nous joindre</h6>
            <div style={col}>
              <a style={lk} href="mailto:habitek@etsmtl.ca">habitek@etsmtl.ca</a>
              <span style={{ ...lk, color: 'rgba(255,255,255,0.62)' }}>Local D-2015, ÉTS</span>
              <a style={lk} href="https://www.etsmtl.ca/clubs/habitek" target="_blank" rel="noopener">Page ÉTS</a>
            </div>
          </div>
          <div>
            <h6 style={h}>Suivre</h6>
            <div style={col}>
              <a style={lk} href="https://www.instagram.com/habitek.ets/" target="_blank" rel="noopener">Instagram</a>
              <a style={lk} href="https://www.linkedin.com/in/habitek-ets-2a072a375/" target="_blank" rel="noopener">LinkedIn</a>
            </div>
          </div>
        </div>
        <div style={{ paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.12)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.04em' }}>
          <span>© HABiTEK-ÉTS 2025–2026</span>
          <span>habitek.ca · etsmtl.ca/clubs/habitek</span>
        </div>
      </div>
    </footer>
  );
}

/* ---- Sponsor data (logos provided by club, 2025) ----
   `dark: true` → logo art is light/white, needs a dark tile to be visible. */
const SPONSORS = [
  { name: 'École de technologie supérieure', file: 'ets.png',           kind: 'svgpng' },
  { name: 'Bâtiment Passif Québec',          file: 'bpq.png' },
  { name: 'Institut ADAPT',                  file: 'institut-adapt.svg' },
  { name: 'Cadwork',                         file: 'cadwork.jpg' },
  { name: 'ROCKWOOL',                        file: 'rockwool.png' },
  { name: 'SIGA',                            file: 'siga.png' },
  { name: 'SOPREMA',                         file: 'soprema.png' },
  { name: 'TELUS',                           file: 'telus.png' },
  { name: 'Rothoblaas',                      file: 'rothoblaas.png' },
  { name: 'Goodfellow',                      file: 'goodfellow.png' },
  { name: 'Igloo Cellulose',                 file: 'igloo.png' },
  { name: 'MSL',                             file: 'msl.png' },
  { name: 'NZP Fenestration',                file: 'nzp.png', dark: true },
  { name: 'Vortex Isolation',                file: 'vortex.png' },
  { name: 'L. Villeneuve',                   file: 'lvilleneuve.png' },
];

function SponsorTile({ s }) {
  return (
    <div className="card" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 26, minHeight: 132,
      background: s.dark ? 'var(--habitek-ink)' : '#fff',
    }}>
      <img src={`../../assets/partners/${s.file}`} alt={s.name}
           style={{ maxHeight: 64, maxWidth: '82%', width: 'auto', objectFit: 'contain' }} />
    </div>
  );
}

Object.assign(window, { PAGES, Nav, Eyebrow, Photo, SiteFooter, SPONSORS, SponsorTile });
