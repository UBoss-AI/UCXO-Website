'use client';

import { useLocalize, useTranslation } from '@/i18n/LocaleProvider';
import { ArrowUpRight, Instagram, Linkedin, MessageCircle, Youtube } from 'lucide-react';
import { Brand } from './Header';
import { publicHttpsUrl } from './public-links';
import './footer.css';

const legalName=process.env.NEXT_PUBLIC_UCXO_LEGAL_NAME?.trim();

const channels = [
  {label:'LinkedIn',url:process.env.NEXT_PUBLIC_UCXO_LINKEDIN||'https://www.linkedin.com/showcase/ubossai/about/',icon:Linkedin},
  {label:'Instagram',url:process.env.NEXT_PUBLIC_UCXO_INSTAGRAM,icon:Instagram},
  {label:'YouTube',url:process.env.NEXT_PUBLIC_UCXO_YOUTUBE,icon:Youtube},
  {label:'WhatsApp',url:process.env.NEXT_PUBLIC_UCXO_WHATSAPP,icon:MessageCircle},
].flatMap(({label,url,icon})=>{
  const href=publicHttpsUrl(url);
  return href?[{label,href,icon}]:[];
});

export default function Footer({showGeneralEmail=false}: {showGeneralEmail?: boolean}) {
  const localize = useLocalize();
  const {t}=useTranslation();
  return localize(
    <footer className="footer section-wrap">
      <div className="footer-main">
        <div><Brand/><p>Business execution, coordinated.</p></div>
        <div className="footer-links">
          <a href="/#platform">Platform</a><a href="/#modules">Modules</a>
          <a href="/how-it-works/">How it works</a><a href="/#use-cases">Use cases</a>
          <a href="/#oversight">Oversight</a><a href="/#partners">Partners</a><a href="/privacy/">Privacy policy</a>
        </div>
        <a href="#top" className="back-top">Back to top <ArrowUpRight size={16}/></a>
      </div>
      <div className="footer-contact">
        <strong>Pranav Singh</strong>
        <a href="tel:+917303089502"><bdi>+91 730 308 9502</bdi></a>
        <a href="mailto:sales@ubossai.com">sales@ubossai.com</a>
        {showGeneralEmail&&<a href="mailto:info@ubossai.com">info@ubossai.com</a>}
        {channels.length>0&&<ul className="footer-socials" aria-label="UBOSS AI social channels">
          {channels.map(({label,href,icon:Icon})=><li key={label}><a href={href} aria-label={label} title={label}><Icon size={17} aria-hidden="true"/></a></li>)}
        </ul>}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} <a href="https://www.ubossai.com/">UBOSS AI™</a></span>
        <span>UCXO.ai™ is a product of UBOSS AI™ · Intelligence Engineered</span>
        <span>Human-led. AI-powered. Accountable by design.</span>
        {legalName?<span data-i18n-text-ready>{t('UBOSS AI™, UCXO.ai™ and UAvatar AI™ are trademarks of {value}.').replace('{value}',()=>legalName)}</span>:<span>UBOSS AI™, UCXO.ai™ and UAvatar AI™ are trademarks.</span>}
      </div>
    </footer>
  );
}
