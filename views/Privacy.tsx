'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {useLocalize,useTranslation} from '@/i18n/LocaleProvider';
import '@/components/pitch.css';

export default function Privacy(){
 const localize=useLocalize();
 const {t,locale}=useTranslation();
 return localize(<><Header/><main id="top" className="privacy-page section-wrap">
  <h1>Privacy policy</h1>
  <p className="privacy-updated" data-i18n-text-ready>{t('Last updated: {value}').replace('{value}',()=>new Intl.DateTimeFormat(locale,{dateStyle:'long'}).format(new Date(2026,11,15)))}</p>
  <p>This notice describes how the UCXO.ai™ website handles demo enquiries and language preferences.</p>
  <h2>Demo enquiries</h2>
  <p>When you send the demo form, UBOSS AI™ receives the details you enter: your name, work email, company, job title, company size, country, the ERP you use, what you are interested in, your goals, and any preferred date, time and time zone.</p>
  <p>We store each request on our website server and email it to our sales team at sales@ubossai.com. We use these details only to reply, arrange a demo, and discuss the next steps you ask for.</p>
  <h2>Language preferences</h2>
  <p>The site saves your language choice in your browser. If you change languages while filling in the form, the site temporarily keeps the draft in that browser tab.</p>
  <h2>Contact</h2>
  <p>For questions about your enquiry or to request a correction or deletion, email <a href="mailto:sales@ubossai.com">sales@ubossai.com</a>.</p>
 </main><Footer/></>);
}
