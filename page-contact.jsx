/* Page 5 — Nous rejoindre / Nous contacter */

function ContactHero() {
  return (
    <section className="section--tight" style={{ paddingTop: 64, paddingBottom: 16 }}>
      <div className="wrap" style={{ maxWidth: 820 }}>
        <Eyebrow>Nous joindre</Eyebrow>
        <h1 className="h-sec">Envie de faire partie de l'aventure&nbsp;?</h1>
        <p className="lead">
          Que vous soyez étudiant·e curieux·se de mettre la main à la pâte, ou entreprise qui croit
          en la construction de demain — on a une place pour vous.
        </p>
      </div>
    </section>
  );
}

function Field({ label, children, id }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

function MembreForm() {
  return (
    <article id="membre" className="card" style={{ padding: '34px 34px 38px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <span style={{ fontSize: 26 }}>🛠️</span>
        <h2 className="display" style={{ fontSize: 28 }}>Devenir membre</h2>
      </div>
      <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--fg-2)', margin: '0 0 24px' }}>
        Tu étudies à l'ÉTS et l'idée de construire des bâtiments qui consomment presque zéro
        énergie t'intéresse&nbsp;? HABiTEK est fait pour toi. Peu importe ta discipline — si t'as de
        la drive et de la curiosité, on t'accueille.
      </p>
      <form onSubmit={e => e.preventDefault()}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 18px' }}>
          <Field id="m-nom" label="Nom"><input id="m-nom" type="text" placeholder="Ton nom complet" /></Field>
          <Field id="m-prog" label="Programme"><input id="m-prog" type="text" placeholder="Ex. Génie de la construction" /></Field>
        </div>
        <Field id="m-annee" label="Année">
          <select id="m-annee" defaultValue="">
            <option value="" disabled>Choisir…</option>
            <option>1re année</option><option>2e année</option><option>3e année</option>
            <option>4e année et +</option><option>Cycles supérieurs</option>
          </select>
        </Field>
        <Field id="m-interet" label="Ce qui t'intéresse dans HABiTEK">
          <select id="m-interet" defaultValue="">
            <option value="" disabled>Choisir un pôle…</option>
            <option>Conception & modélisation</option>
            <option>Construction & chantier</option>
            <option>Communications & partenariats</option>
            <option>Je ne sais pas encore</option>
          </select>
        </Field>
        <Field id="m-msg" label="Message libre"><textarea id="m-msg" placeholder="Parle-nous un peu de toi…" /></Field>
        <button className="btn btn--primary" type="submit" style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}>
          Je veux rejoindre l'équipe
        </button>
      </form>
    </article>
  );
}

function CommanditaireForm() {
  return (
    <article id="commanditaire" className="card" style={{ padding: '34px 34px 38px', background: 'var(--habitek-ink)', borderColor: 'transparent' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <span style={{ fontSize: 26 }}>🤝</span>
        <h2 className="display" style={{ fontSize: 28, color: '#fff' }}>Devenir commanditaire</h2>
      </div>
      <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(255,255,255,0.78)', margin: '0 0 22px' }}>
        Votre entreprise partage nos valeurs de performance, d'innovation et de durabilité&nbsp;?
        Un partenariat avec HABiTEK, c'est une visibilité concrète auprès des futurs ingénieurs et
        architectes du Québec — et une contribution directe à la promotion du standard Passivhaus.
      </p>
      <div style={{ fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', margin: '0 0 12px' }}>
        Plan de partenariat · Sponsorship plan
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        <a className="dl" href="assets/HABiTEK_Plan_Partenariat_2025-2026_FR.pdf" download>
          <span className="dl__flag">FR</span>
          <span>
            <b>Plan de partenariat</b>
            <small>PDF · français · 2025-2026</small>
          </span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto' }}>
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/>
          </svg>
        </a>
        <a className="dl" href="assets/HABiTEK_Plan_Partenariat_2025-2026_EN.pdf" download>
          <span className="dl__flag">EN</span>
          <span>
            <b>Sponsorship plan</b>
            <small>PDF · English · 2025-2026</small>
          </span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto' }}>
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/>
          </svg>
        </a>
      </div>
      <form onSubmit={e => e.preventDefault()} style={{ marginTop: 22 }}>
        <div className="form-dark">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 18px' }}>
            <Field id="c-nom" label="Nom"><input id="c-nom" type="text" placeholder="Votre nom" /></Field>
            <Field id="c-ent" label="Entreprise"><input id="c-ent" type="text" placeholder="Nom de l'entreprise" /></Field>
          </div>
          <Field id="c-courriel" label="Courriel"><input id="c-courriel" type="email" placeholder="vous@entreprise.com" /></Field>
          <Field id="c-msg" label="Message"><textarea id="c-msg" placeholder="Comment souhaitez-vous nous soutenir ?" /></Field>
        </div>
        <button className="btn btn--primary" type="submit" style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}>
          Explorer le partenariat
        </button>
      </form>
    </article>
  );
}

function ContactInfo() {
  const items = [
    { icon: '📧', label: 'Courriel', value: 'habitek@etsmtl.ca', href: 'mailto:habitek@etsmtl.ca' },
    { icon: '🌐', label: 'Site', value: 'habitek.ca', href: 'https://www.etsmtl.ca/clubs/habitek' },
    { icon: '📍', label: 'Local', value: 'D-2015, ÉTS Montréal', href: null },
  ];
  return (
    <section className="section--tight" style={{ paddingBottom: 80 }}>
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr) auto', gap: 18, alignItems: 'center' }}>
          {items.map(it => (
            <div key={it.label} className="card" style={{ padding: '20px 22px' }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{it.icon}</div>
              <div style={{ fontFamily: 'var(--font-text)', fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--habitek-red)', marginBottom: 4 }}>{it.label}</div>
              {it.href
                ? <a href={it.href} style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--habitek-ink)', textDecoration: 'none', borderBottom: '1px solid var(--border-strong)' }}>{it.value}</a>
                : <span style={{ fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--habitek-ink)' }}>{it.value}</span>}
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10 }}>
            <a className="social" href="https://www.instagram.com/habitek.ets/" target="_blank" rel="noopener" aria-label="Instagram">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>
            </a>
            <a className="social" href="https://www.linkedin.com/in/habitek-ets-2a072a375/" target="_blank" rel="noopener" aria-label="LinkedIn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="3"/><line x1="7" y1="10" x2="7" y2="17"/><circle cx="7" cy="6.5" r="1.2" fill="currentColor" stroke="none"/><path d="M11 17v-4a2.5 2.5 0 015 0v4"/><line x1="11" y1="10" x2="11" y2="17"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PageContact() {
  return (
    <>
      <Nav active="contact.html" />
      <ContactHero />
      <section className="section--tight" style={{ paddingTop: 8 }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
          <MembreForm />
          <CommanditaireForm />
        </div>
      </section>
      <ContactInfo />
      <SiteFooter />
    </>
  );
}
window.PageContact = PageContact;
