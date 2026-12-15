'use client';

import { useLocalize, useTranslation } from '@/i18n/LocaleProvider';
import { Globe, Instagram, Linkedin, Mail, MessageCircle, Phone, Youtube } from 'lucide-react';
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

export default function Footer() {
  const localize = useLocalize();
  const {t}=useTranslation();
  return localize(
    <footer className="footer site-footer section-wrap">
      <div className="sf-grid">
        <div className="sf-brand">
          <Brand/>
          <p>One Intelligent Platform. Smarter Workflows. Better Business Performance.</p>
          <ul className="sf-socials" aria-label="UBOSS AI social channels">
            <li><a href="https://www.ubossai.com/" aria-label="https://www.ubossai.com/"><Globe size={18} aria-hidden="true"/></a></li>
            {channels.map(({label,href,icon:Icon})=><li key={label}><a href={href} aria-label={label} title={label}><Icon size={18} aria-hidden="true"/></a></li>)}
          </ul>
        </div>
        <nav className="sf-col" aria-labelledby="sf-product">
          <h2 id="sf-product">Product</h2>
          <a href="/#platform">Platform</a>
          <a href="/#modules">Modules</a>
          <a href="/how-it-works/">How it works</a>
          <a href="/#use-cases">Use cases</a>
          <a href="/#oversight">Oversight</a>
        </nav>
        <nav className="sf-col" aria-labelledby="sf-company">
          <h2 id="sf-company">Company</h2>
          <a href="/#partners">Partners</a>
          <a href="https://www.ubossai.com/partners">Become a partner</a>
          <a href="/book-a-demo/">Book a Demo</a>
          <a href="https://app.ucxo.ai/sign-in?signedout=1">Sign in</a>
          <a href="/privacy/">Privacy policy</a>
        </nav>
        <div className="sf-col sf-contact">
          <h2>Contact</h2>
          <strong>Pranav Singh</strong>
          <a href="tel:+917303089502"><Phone size={16} aria-hidden="true"/><bdi>+91 730 308 9502</bdi></a>
          <a href="mailto:sales@ubossai.com"><Mail size={16} aria-hidden="true"/>sales@ubossai.com</a>
          <a href="mailto:info@ubossai.com"><Mail size={16} aria-hidden="true"/>info@ubossai.com</a>
          <a className="sf-app" href="https://app.ucxo.ai/install">
            <img src="/app-qr/ucxo-app-qr.jpg" width={60} height={60} alt="" draggable={false}/>
            <span>Scan this QR to get the UCXO App</span>
          </a>
        </div>
      </div>
      <div className="sf-bottom">
        <div className="sf-legal"><span>© {new Date().getFullYear()} <a href="https://www.ubossai.com/">UBOSS AI™</a></span><span>UCXO.ai™ is a product of UBOSS AI™ · Intelligence Engineered</span></div>
        {legalName?<span data-i18n-text-ready>{t('UBOSS AI™, UCXO.ai™ and UAvatar AI™ are trademarks of {value}.').replace('{value}',()=>legalName)}</span>:<span>UBOSS AI™, UCXO.ai™ and UAvatar AI™ are trademarks.</span>}
      </div>
    </footer>
  );
}
