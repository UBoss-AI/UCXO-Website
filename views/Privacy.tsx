'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {useLocalize} from '@/i18n/LocaleProvider';
import '@/components/pitch.css';

export default function Privacy(){
 const localize=useLocalize();
 return localize(<><Header/><main id="top" className="privacy-page section-wrap">
  <h1>Privacy policy</h1>
  <p>This notice describes how the UCXO.ai™ website handles demo enquiries and language preferences.</p>
  <h2>Demo enquiries</h2>
  <p>The demo form prepares a message in your email app. If you send it, UBOSS AI™ receives the contact, company, and workflow details you choose to share. We use those details to reply, arrange a demo, and discuss the next steps you request.</p>
  <h2>Language preferences</h2>
  <p>The site saves your language choice in your browser. If you change languages while filling in the form, the site temporarily keeps the draft in that browser tab.</p>
  <h2>Contact</h2>
  <p>For questions about your enquiry or to request a correction or deletion, email <a href="mailto:sales@ubossai.com">sales@ubossai.com</a>.</p>
 </main><Footer/></>);
}
