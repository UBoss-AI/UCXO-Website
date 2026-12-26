'use client';

import LinkLanguage from '@/i18n/LocaleProvider';
import { useLocalize, useTranslation } from '@/i18n/LocaleProvider';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './header.css';

const navigation = [
  {label:'Platform',href:'/#platform'},
  {label:'Modules',href:'/#modules'},
  {label:'How it works',href:'/how-it-works/'},
  {label:'Use cases',href:'/#use-cases'},
  {label:'Oversight',href:'/#oversight'},
  {label:'Partners',href:'/#partners'},
];

export function Brand() {
  const localize = useLocalize();
  return localize(
    <div className="brand-block">
      <a className="brand" href="/#top" aria-label="UCXO.ai™ home">
        <img className="brand-logo" src="/branding/ucxo-mark.svg" width={100} height={100} alt=""/>
        <span className="brand-word" aria-hidden="true">
          {/* The x is two arrows meeting: one light, one purple. Letters come from CSS. */}
          <svg className="brand-x" viewBox="0 0 100 100" fill="none" strokeWidth={21} strokeLinejoin="miter"><path d="M6 4L43 50L6 96" stroke="#F2F4F1"/><path d="M94 4L57 50L94 96" stroke="#8257FF"/></svg>
          <b/><em/>
        </span>
      </a>
      <a className="brand-parent" href="https://www.ubossai.com/">by UBOSS AI™ · Intelligence Engineered</a>
    </div>
  );
}

export default function Header() {
  const localize = useLocalize();
  const [open,setOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  // From 1024px up the menu sits in the header. Some languages have longer labels, so if they
  // do not fit we fall back to the menu button instead of letting the header overflow.
  const {locale} = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const needed = useRef(0);
  const [compact,setCompact] = useState(false);
  useEffect(()=>{needed.current=0;setCompact(false);},[locale]);
  useEffect(()=>{
    const check=()=>{
      const el=ref.current;if(!el)return;
      if(window.innerWidth<1024)return;
      if(el.classList.contains('compact')){if(el.clientWidth>needed.current)setCompact(false);}
      else if(el.scrollWidth>el.clientWidth+1){needed.current=el.scrollWidth;setCompact(true);}
    };
    check();
    window.addEventListener('resize',check);
    document.fonts?.ready.then(check);
    return()=>window.removeEventListener('resize',check);
  });
  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>8);
    update();window.addEventListener('scroll',update,{passive:true});
    return()=>window.removeEventListener('scroll',update);
  },[]);
  return localize(
    <header ref={ref} className={['header',scrolled||open?'scrolled':'',compact?'compact':''].filter(Boolean).join(' ')}>
      <Brand/>
      <nav className={open?'nav open':'nav'} aria-label="Main navigation">
        {navigation.map(({label,href})=><a href={href} key={href} onClick={()=>setOpen(false)}>{label}</a>)}
        <a className="nav-sign-in" href="https://app.ucxo.ai/sign-in?signedout=1" onClick={()=>setOpen(false)}>Sign in</a>
        <a className="nav-app-qr" href="https://app.ucxo.ai/install" onClick={()=>setOpen(false)}>
          <img src="/app-qr/ucxo-app-qr.jpg" width={84} height={84} alt="" draggable={false}/>
          <span>Scan this QR to get the UCXO App</span>
        </a>
      </nav>
      <div className="header-actions">
        <LinkLanguage/>
        <a className="book-demo-button" href="/book-a-demo/"><span>Book a Demo</span><ArrowUpRight size={15}/></a>
        <a className="sign-in-button" href="https://app.ucxo.ai/sign-in?signedout=1"><span>Sign in</span><ArrowUpRight size={15}/></a>
        <button className="mobile-menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </header>
  );
}
