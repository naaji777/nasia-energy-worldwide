import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ChevronDown, Globe2, MapPin, Menu, Phone, Mail, X } from 'lucide-react';
import { translations, type Language } from '@/lib/translations';
const logo = '/images/nasia-logo.jpeg';
const LanguageContext = createContext<{ language: Language; setLanguage: (l: Language) => void }>({ language: 'en', setLanguage: () => {} });
export function useLanguage() { const c = useContext(LanguageContext); return { ...c, t: translations[c.language] }; }
export const paths = ['/', '/about', '/products', '/markets', '/stations', '/contact'] as const;
export function Site({ children }: { children: ReactNode }) {
 const [language,setLanguage]=useState<Language>('en'); const [open,setOpen]=useState(false); const [ready,setReady]=useState(false); const t=translations[language];
 useEffect(()=>{setReady(true);},[]);
 useEffect(()=>{ document.documentElement.lang=language; },[language]);
 return <LanguageContext.Provider value={{language,setLanguage}}><div className="site" data-testid={ready?'site-ready':'site-loading'}>
 <div className="topbar"><div className="container topbar-inner"><span>{t.top}</span><div><a href="tel:+254794285833"><Phone size={12}/> +254 794 285833</a><span className="top-location"><MapPin size={12}/> Eldoret & Nairobi, Kenya</span></div></div></div>
 <header className="header"><div className="container header-inner"><Link to="/" aria-label="Nasia Energy Limited"><img src={logo} width="80" height="80" alt="Nasia Energy Limited" className="logo"/></Link>
 <nav aria-label={t.quick} className={open?'navigation is-open':'navigation'}>{paths.map((p,i)=><Link key={p} to={p} activeProps={{className:'active'}} activeOptions={{exact:true}} onClick={()=>setOpen(false)}>{t.nav[i]}</Link>)}</nav>
 <div className="header-actions"><div className="language-select"><Globe2 size={16}/><select aria-label={t.language} value={language} onChange={e=>setLanguage(e.target.value as Language)}><option value="en">EN</option><option value="fr">FR</option><option value="so">SO</option></select><ChevronDown size={12}/></div><Link to="/contact" className="button button-primary header-cta">{t.request}<ArrowUpRight size={16}/></Link><button className="menu-button" aria-label={open?t.close:t.menu} onClick={()=>setOpen(!open)} aria-expanded={open}>{open?<X/>:<Menu/>}</button></div>
 </div></header>
 <main>{children}</main>
 <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><Link to="/" aria-label="Nasia Energy Limited"><img src={logo} width="100" height="100" loading="lazy" alt="Nasia Energy Limited"/></Link><h3>Nasia Energy Limited</h3><em>{t.slogan}</em><p>{t.footerText}</p></div><div><h4>{t.quick}</h4>{paths.slice(1).map((p,i)=><Link key={p} to={p}>{t.nav[i+1]}</Link>)}</div><div><h4>{t.products}</h4><Link to="/products">{t.productTypes[0]}</Link><Link to="/products">{t.productTypes[1]}</Link><h4 className="footer-subtitle">{t.markets}</h4>{t.countries.map(c=><span key={c}>{c}</span>)}</div><div><h4>{t.getInTouch}</h4><a href="tel:+254794285833"><Phone size={15}/>+254 794 285833</a><a href="mailto:nasiaenergylimited@gmail.com"><Mail size={15}/>nasiaenergylimited@gmail.com</a><span><MapPin size={15}/>Eldoret & Nairobi, Kenya</span><a href="https://wa.me/254794285833" target="_blank" rel="noreferrer">{t.whatsapp}<ArrowUpRight size={14}/></a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Nasia Energy Limited. {t.rights}</span><span>{t.slogan}</span>
  <p className="text-center text-sm mt-4">
  Developed By <span className="text-yellow-400 font-semibold">Naaji</span>
</p></div></footer>
 <a className="floating-whatsapp" href="https://wa.me/254794285833" target="_blank" rel="noreferrer" aria-label={t.whatsapp}><svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2"><path d="M27 15.5a11 11 0 0 1-16.2 9.7L5 27l1.6-5.5A11 11 0 1 1 27 15.5Z"/><path d="M11 10c-3 4 4 11 8 10l2-3-4-2-1 2-3-3 1-2-3-2Z"/></svg></a>
 </div></LanguageContext.Provider>;
}
