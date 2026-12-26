'use client';
import {useLocalize} from '@/i18n/LocaleProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DemoForm from '@/components/DemoForm';
import {ArrowUpRight,CalendarDays,Check,Mail,Phone} from 'lucide-react';
import {publicHttpsUrl} from '@/components/public-links';
import UcxoLoader from '@/components/UcxoLoader';
import {useState} from 'react';
import '@/app/book-a-demo/demo.css';


const calendarUrl=publicHttpsUrl(process.env.NEXT_PUBLIC_UCXO_BOOKING_URL);

/* Booking calendar with the UCXO loader showing until the calendar page has loaded. */
function CalendarFrame({src}:{src:string}){const localize=useLocalize();const[loaded,setLoaded]=useState(false);return localize(<div className="demo-calendar-frame"><iframe src={src} title="Book a time with Pranav Singh" loading="lazy" referrerPolicy="strict-origin" onLoad={()=>setLoaded(true)}/>{!loaded&&<div className="media-loading" aria-hidden="true"><UcxoLoader size={40} tile/></div>}</div>);}

export default function BookADemo(){const localize=useLocalize();return localize(<><Header/><main className="demo-page" id="top">
 <div className="demo-layout">
  <section className="demo-intro" aria-labelledby="demo-heading">
   <h1 id="demo-heading">Book a demo.<br/><span>For your team.</span></h1>
   <p className="demo-lead">See UCXO.ai™ with a workflow from your business.</p>
   <div className="demo-journey" aria-hidden="true"><span>YOUR OBJECTIVE</span><i/><span>PEOPLE + AI</span><i/><span>OUTCOME<Check size={12}/></span></div>
   <div className="demo-expect"><h2>What to expect</h2>{[
    ['01','Start with your goals','Tell us where work gets stuck.'],
    ['02','See the product in action','Walk through the tools relevant to your team.'],
   ].map(([number,title,copy])=><div className="demo-expect-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div>
   <div className="demo-contact-card">
    <h2>Contact</h2>
    <strong>Pranav Singh</strong>
    <a href="mailto:sales@ubossai.com"><Mail size={15} aria-hidden="true"/>sales@ubossai.com</a>
    <a href="tel:+917303089502"><Phone size={15} aria-hidden="true"/><bdi>+91 730 308 9502</bdi></a>
   </div>
   <div className="demo-partners"><h2>Our partners</h2><div><img data-i18n-aria-ready src="/partners/spm.jpeg" width={558} height={549} alt="SPM Medicare" loading="lazy"/><img data-i18n-aria-ready src="/partners/tianum-lifecare.jpeg" width={358} height={327} alt="Tianum Lifecare" loading="lazy"/></div></div>
  </section>
  <section className="demo-form-panel" aria-labelledby="demo-form-title"><div className="demo-form-top"><span className="demo-tag"><span/>PERSONAL DEMO</span></div><h2 id="demo-form-title">Your details</h2><p>Tell us a little about your team.</p><DemoForm/>
   {calendarUrl&&<section className="demo-booking" aria-labelledby="demo-booking-title">
    <h3 id="demo-booking-title"><CalendarDays size={19} aria-hidden="true"/> Book a time with Pranav Singh</h3>
    <p>See available times and reserve your demo.</p>
    <CalendarFrame src={calendarUrl}/>
    <a className="button primary" href={calendarUrl}>Open booking calendar <ArrowUpRight size={16}/></a>
   </section>}
  </section>
 </div>

 </main><Footer/></>)}
