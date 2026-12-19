import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import data from './content.generated.json';
import { LANGS, UI, CAT_TEXT, TITLES } from './i18n.js';
import { BODIES } from './translations.js';
import { enhance } from './enhance.js';
import './content.generated.css';
import './styles.css';

const CATS = data.cats;                                   // { start: [pageIds], ... } in reading order
const CAT_IDS = Object.keys(CATS);
const ORDER = CAT_IDS.flatMap(c => CATS[c].map(p => [c, p]));
const POPULAR = ['quickstart', 'navigation', 'live', 'npm', 'designer', 'server'];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
};

/* ---------- small helpers ---------- */
const title = (id, lang) => data.pages[id].title[lang] || (TITLES[lang] && TITLES[lang][id]) || data.pages[id].title.en;
function body(id, lang) {
  const p = data.pages[id];
  if (p.html[lang]) return { html: p.html[lang], translated: true };
  const b = BODIES[lang] && BODIES[lang][id];
  return b ? { html: b, translated: true } : { html: p.html.en, translated: false };
}
const plain = h => h.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
function parseHash() {
  const h = location.hash.replace(/^#\/?/, '').split('?')[0].split('/').filter(Boolean);
  if (h.length >= 2 && data.pages[h[1]]) return { cat: data.pages[h[1]].cat, page: h[1] };
  return { cat: null, page: null };
}
const initialLang = () => {
  const q = new URLSearchParams(location.search).get('lang') || store.get('wm-docs-lang') || (navigator.language || 'en').slice(0, 2);
  return LANGS.some(l => l.code === q) ? q : 'en';
};

/* ---------- icons (24px, stroke) ---------- */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };
const ICONS = {
  rocket: <g {...P}><path d="M5 19c0-3 1-5 3-7l3 3c-2 2-4 3-6 4z" /><path d="M9 15l5-9c2-3 5-3 7-3 0 2 0 5-3 7l-9 5" /><circle cx="15.5" cy="8.5" r="1.3" /></g>,
  plug: <g {...P}><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v4" /></g>,
  data: <g {...P}><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></g>,
  map: <g {...P}><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6zM9 4v14M15 6v14" /></g>,
  tool: <g {...P}><path d="M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z" /></g>,
  shield: <g {...P}><path d="M12 3l8 3v6c0 4.5-3.2 7.5-8 9-4.8-1.5-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></g>
};
const Icon = ({ name, size = 24 }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;
const CAT_ICON = { start: 'rocket', integrate: 'plug', data: 'data', features: 'map', tools: 'tool', operate: 'shield' };

/* ---------- search ---------- */
function useIndex(lang) {
  return useMemo(() => ORDER.map(([cat, id]) => {
    const t = title(id, lang), b = body(id, lang), text = plain(b.html);
    return { cat, id, title: t, text, low: (t + ' ' + text).toLowerCase(), lowTitle: t.toLowerCase() };
  }), [lang]);
}
function search(index, q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean); if (!words.length) return [];
  return index.map(p => {
    if (!words.every(w => p.low.includes(w))) return null;
    let score = 0; words.forEach(w => { if (p.lowTitle.includes(w)) score += 20; score += Math.min(10, p.low.split(w).length - 1); });
    const at = p.low.indexOf(words[0]), from = Math.max(0, at - 40), snip = (from ? '…' : '') + p.text.slice(from, from + 120) + '…';
    return { p, score, snip };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
}

/* ---------- pieces ---------- */
function TopBar({ lang, setLang, theme, setTheme, t, onMenu, index, go }) {
  const [q, setQ] = useState(''), [open, setOpen] = useState(false), [sel, setSel] = useState(0), [langOpen, setLangOpen] = useState(false), ref = useRef(null), box = useRef(null);
  const results = useMemo(() => search(index, q), [index, q]);
  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => {
    const k = e => { if ((e.key === '/' && !/input|textarea|select/i.test(e.target.tagName)) || (e.key === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); ref.current && ref.current.focus(); } };
    const c = e => { if (box.current && !box.current.contains(e.target)) { setOpen(false); setLangOpen(false); } };
    document.addEventListener('keydown', k); document.addEventListener('mousedown', c); return () => { document.removeEventListener('keydown', k); document.removeEventListener('mousedown', c); };
  }, []);
  const pick = r => { go(r.p.cat, r.p.id); setQ(''); setOpen(false); ref.current.blur(); };
  const key = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel(s => Math.min(results.length - 1, s + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel(s => Math.max(0, s - 1)); }
    else if (e.key === 'Enter' && results[sel]) pick(results[sel]);
    else if (e.key === 'Escape') { setOpen(false); ref.current.blur(); }
  };
  const next = { auto: 'light', light: 'dark', dark: 'auto' }[theme];
  return (
    <header className="appbar" ref={box}>
      <button className="iconbtn menu" onClick={onMenu} aria-label={t.menu}><svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" {...P} /></svg></button>
      <a className="brand" href="#/" aria-label={t.home}>
        <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="7" fill="#1a73e8" /><path d="M7 14l9-6 9 6v10H7z" fill="#fff" /><path d="M12 24v-7h8v7" fill="#1a73e8" /></svg>
        <span><b>Warehouse Map</b><i>{t.docs}</i></span>
      </a>
      <div className="searchbox">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" {...P} /><path d="M16 16l5 5" {...P} /></svg>
        <input ref={ref} value={q} onChange={e => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={key} placeholder={t.search} aria-label={t.search} />
        <kbd>/</kbd>
        {open && q && (
          <div className="results" role="listbox">
            {results.length ? results.map((r, i) => (
              <a key={r.p.id} role="option" aria-selected={i === sel} className={i === sel ? 'on' : ''} href={'#/' + r.p.cat + '/' + r.p.id} onMouseEnter={() => setSel(i)} onClick={e => { e.preventDefault(); pick(r); }}>
                <small>{CAT_TEXT[lang] ? CAT_TEXT[lang][r.p.cat][0] : CAT_TEXT.en[r.p.cat][0]}</small><b>{r.p.title}</b><span>{r.snip}</span>
              </a>)) : <div className="none">{t.noResults} “{q}”</div>}
          </div>)}
      </div>
      <a className="pill link" href="../designer/">{t.designer}</a>
      <div className="dd">
        <button className="pill" onClick={() => setLangOpen(!langOpen)} aria-haspopup="listbox" aria-expanded={langOpen}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" {...P} /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" {...P} /></svg>{LANGS.find(l => l.code === lang).name}</button>
        {langOpen && <div className="menu" role="listbox">{LANGS.map(l => <button key={l.code} role="option" aria-selected={l.code === lang} className={l.code === lang ? 'on' : ''} onClick={() => { setLang(l.code); setLangOpen(false); }}><span>{l.name}</span><small>{l.full ? t.fullLang : t.partLang}</small></button>)}</div>}
      </div>
      <button className="iconbtn" onClick={() => setTheme(next)} title={t.theme + ': ' + t[theme]} aria-label={t.theme + ': ' + t[theme]}>
        {theme === 'dark' ? <svg width="22" height="22" viewBox="0 0 24 24"><path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z" {...P} /></svg>
          : theme === 'light' ? <svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" {...P} /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" {...P} /></svg>
          : <svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" {...P} /><path d="M12 4v16" {...P} /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" /></svg>}
      </button>
    </header>);
}

function SideNav({ route, lang, t, open, close }) {
  const [openCat, setOpenCat] = useState({});
  useEffect(() => { if (route.cat) setOpenCat(o => ({ ...o, [route.cat]: true })); }, [route.cat]);
  return (
    <nav className={'sidenav' + (open ? ' open' : '')} aria-label="Contents">
      <a className={'navhome' + (!route.page ? ' on' : '')} href="#/" onClick={close}>{t.home}</a>
      {CAT_IDS.map(c => {
        const isOpen = openCat[c] !== false && (openCat[c] || c === 'start');
        return (
          <div key={c} className="navcat">
            <button className={'cathead' + (route.cat === c ? ' cur' : '')} aria-expanded={isOpen} onClick={() => setOpenCat({ ...openCat, [c]: !isOpen })}>
              <Icon name={CAT_ICON[c]} size={20} /><span>{(CAT_TEXT[lang] || CAT_TEXT.en)[c][0]}</span>
              <svg className="chev" width="18" height="18" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" {...P} /></svg>
            </button>
            {isOpen && <ul>{CATS[c].map(p => <li key={p}><a className={route.page === p ? 'on' : ''} aria-current={route.page === p ? 'page' : undefined} href={'#/' + c + '/' + p} onClick={close}>{title(p, lang)}</a></li>)}</ul>}
          </div>);
      })}
    </nav>);
}

function Toc({ items, t }) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!items.length) return;
    const obs = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }); }, { rootMargin: '-80px 0px -70% 0px' });
    items.forEach(i => { const el = document.getElementById(i.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [items]);
  if (!items.length) return <aside className="toc" />;
  return (
    <aside className="toc" aria-label={t.onThisPage}>
      <h6>{t.onThisPage}</h6>
      <ul>{items.map(i => <li key={i.id}><a className={active === i.id ? 'on' : ''} href={'#' + i.id} onClick={e => { e.preventDefault(); document.getElementById(i.id).scrollIntoView({ behavior: 'smooth', block: 'start' }); setActive(i.id); }}>{i.text}</a></li>)}</ul>
    </aside>);
}

function Page({ route, lang, t }) {
  const ref = useRef(null), [toc, setToc] = useState([]), { html, translated } = body(route.page, lang);
  useEffect(() => {
    const el = ref.current; enhance(el, { lang, copy: t.copy });
    const hs = [].slice.call(el.querySelectorAll('h3')); hs.forEach((h, i) => { h.id = 'sec-' + i; });
    setToc(hs.map(h => ({ id: h.id, text: h.textContent })));
    window.scrollTo(0, 0);
  }, [route.page, lang]);
  const idx = ORDER.findIndex(x => x[1] === route.page), prev = ORDER[idx - 1], next = ORDER[idx + 1];
  const catName = (CAT_TEXT[lang] || CAT_TEXT.en)[route.cat][0], langName = LANGS.find(l => l.code === lang).name;
  return (
    <div className="pagewrap">
      <article className="page">
        <nav className="crumbs" aria-label="Breadcrumb"><a href="#/">{t.docs}</a><span>›</span><span>{catName}</span></nav>
        <h1>{title(route.page, lang)}</h1>
        {!translated && <div className="banner">{t.notTranslated.replace('{lang}', langName)}</div>}
        <div key={route.page + lang} className="content" ref={ref} dangerouslySetInnerHTML={{ __html: html }} />
        <div className="pager">
          {prev ? <a className="prev" href={'#/' + prev[0] + '/' + prev[1]}><small>← {t.prev}</small><b>{title(prev[1], lang)}</b></a> : <span />}
          {next ? <a className="next" href={'#/' + next[0] + '/' + next[1]}><small>{t.next} →</small><b>{title(next[1], lang)}</b></a> : <span />}
        </div>
      </article>
      <Toc items={toc} t={t} />
    </div>);
}

function Home({ lang, t }) {
  const names = CAT_TEXT[lang] || CAT_TEXT.en;
  return (
    <div className="home">
      <section className="hero">
        <h1>{t.heroTitle}</h1>
        <p>{t.heroText}</p>
        <div className="cta"><a className="btn primary" href="#/start/quickstart">{t.getStarted}</a><a className="btn" href="../designer/">{t.tryDesigner}</a><a className="btn" href="../">{t.liveDemo}</a></div>
      </section>
      <div className="cards">
        {CAT_IDS.map(c => (
          <div key={c} className="catcard">
            <div className="ic"><Icon name={CAT_ICON[c]} size={28} /></div>
            <h2>{names[c][0]}</h2><p>{names[c][1]}</p>
            <ul>{CATS[c].slice(0, 4).map(p => <li key={p}><a href={'#/' + c + '/' + p}>{title(p, lang)}</a></li>)}</ul>
            <a className="more" href={'#/' + c + '/' + CATS[c][0]}>{t.jump} · {CATS[c].length} {t.pages} →</a>
          </div>))}
      </div>
      <h2 className="poph">{t.popular}</h2>
      <div className="pop">{POPULAR.map(p => <a key={p} href={'#/' + data.pages[p].cat + '/' + p}><small>{names[data.pages[p].cat][0]}</small><b>{title(p, lang)}</b></a>)}</div>
    </div>);
}

function App() {
  const [route, setRoute] = useState(parseHash), [lang, setLangState] = useState(initialLang), [theme, setThemeState] = useState(() => store.get('wm-docs-theme') || 'auto'), [navOpen, setNavOpen] = useState(false);
  const t = Object.assign({}, UI.en, UI[lang]), index = useIndex(lang);
  useEffect(() => { const f = () => { setRoute(parseHash()); setNavOpen(false); }; window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  useEffect(() => {
    const apply = () => { const dark = theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light'); };
    apply(); const mq = matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener('change', apply); return () => mq.removeEventListener('change', apply);
  }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; document.title = (route.page ? title(route.page, lang) + ' - ' : '') + 'Warehouse Map - ' + t.docs; }, [lang, route.page]);
  const setLang = l => { setLangState(l); store.set('wm-docs-lang', l); const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); };
  const setTheme = v => { setThemeState(v); store.set('wm-docs-theme', v); };
  const go = (c, p) => { location.hash = '#/' + c + '/' + p; };
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <TopBar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} t={t} onMenu={() => setNavOpen(!navOpen)} index={index} go={go} />
      <div className="shell">
        <SideNav route={route} lang={lang} t={t} open={navOpen} close={() => setNavOpen(false)} />
        {navOpen && <div className="scrim" onClick={() => setNavOpen(false)} />}
        <main id="main">{route.page ? <Page route={route} lang={lang} t={t} /> : <Home lang={lang} t={t} />}
          <footer className="foot"><span>{t.footer}</span><span>{LANGS.map(l => l.name).join(' · ')}</span></footer>
        </main>
      </div>
    </>);
}

createRoot(document.getElementById('root')).render(<App />);
