'use client';

import LinkLanguage from '@/i18n/LocaleProvider';
import { useLocalize } from '@/i18n/LocaleProvider';
import { useState } from 'react';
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
        <span className="brand-mark" aria-hidden="true"><i/><i/><i/></span><span>UCXO.ai™</span>
      </a>
      <a className="brand-parent" href="https://www.ubossai.com/">by UBOSS AI™ · Intelligence Engineered</a>
    </div>
  );
}

export default function Header() {
  const localize = useLocalize();
  const [open,setOpen] = useState(false);
  return localize(
    <header className="header">
      <Brand/>
      <nav className={open?'nav open':'nav'} aria-label="Main navigation">
        {navigation.map(({label,href})=><a href={href} key={href} onClick={()=>setOpen(false)}>{label}</a>)}
        <a className="nav-pilot" href="/book-a-demo/?interest=pilot" onClick={()=>setOpen(false)}>Start a 30-day pilot</a>
        <a className="nav-app-qr" href="https://app.ucxo.ai/install" onClick={()=>setOpen(false)}>
          <img src="/app-qr/ucxo-app-qr.jpg" width={84} height={84} alt="" draggable={false}/>
          <span>Scan this QR to get the UCXO App</span>
        </a>
      </nav>
      <div className="header-actions">
        <LinkLanguage/>
        <div className="app-qr">
          <span className="app-qr-thumb"><img src="/app-qr/ucxo-app-qr.jpg" width={40} height={40} alt="" draggable={false}/></span>
          <span className="app-qr-text">Scan this QR to get the UCXO App</span>
          <span className="app-qr-pop" aria-hidden="true"><img src="/app-qr/ucxo-app-qr.jpg" width={176} height={176} alt="" draggable={false}/></span>
        </div>
        <a className="book-demo-button" href="/book-a-demo/"><span>Book a Demo</span><ArrowUpRight size={15}/></a>
        <a className="sign-in-button" href="https://app.ucxo.ai/sign-in?signedout=1"><span>Sign in</span><ArrowUpRight size={15}/></a>
        <a className="sign-up-button pilot-button" href="/book-a-demo/?interest=pilot"><span>Start a 30-day pilot</span><ArrowUpRight size={15}/></a>
        <button className="mobile-menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </header>
  );
}
