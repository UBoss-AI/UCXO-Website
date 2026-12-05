'use client';
import {useLocalize} from '@/i18n/LocaleProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DemoForm from '@/components/DemoForm';
import {ArrowUpRight,CalendarDays,Check} from 'lucide-react';
import {publicHttpsUrl} from '@/components/public-links';
import '@/app/book-a-demo/demo.css';


const calendarUrl=publicHttpsUrl(process.env.NEXT_PUBLIC_UCXO_BOOKING_URL);

export default function BookADemo(){const localize=useLocalize();return localize(<><Header/><main className="demo-page" id="top">
 <div className="demo-layout">
  <section className="demo-intro" aria-labelledby="demo-heading">
   <h1 id="demo-heading">Book a demo.<br/><span>For your team.</span></h1>
   <p className="demo-lead">See UCXO.ai™ with a workflow from your business.</p>
   <div className="demo-journey" aria-hidden="true"><span>YOUR OBJECTIVE</span><i/><span>PEOPLE + AI</span><i/><span>OUTCOME<Check size={12}/></span></div>
   <div className="demo-expect"><h2>What to expect</h2>{[
    ['01','Start with your goals','Tell us where work gets stuck.'],
    ['02','See the product in action','Walk through the tools relevant to your team.'],
    ['03','Discuss a pilot','Choose one workflow to try with your team.'],
   ].map(([number,title,copy])=><div className="demo-expect-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div>
  </section>
  <section className="demo-form-panel" aria-labelledby="demo-form-title"><div className="demo-form-top"><span className="demo-tag"><span/>PERSONAL DEMO</span></div><h2 id="demo-form-title">Your details</h2><p>Tell us a little about your team.</p><DemoForm/>
   {calendarUrl&&<section className="demo-booking" aria-labelledby="demo-booking-title">
    <h3 id="demo-booking-title"><CalendarDays size={19} aria-hidden="true"/> Book a time with Pranav Singh</h3>
    <p>See available times and reserve your demo.</p>
    <iframe src={calendarUrl} title="Book a time with Pranav Singh" loading="lazy" referrerPolicy="strict-origin"/>
    <a className="button primary" href={calendarUrl}>Open booking calendar <ArrowUpRight size={16}/></a>
   </section>}
  </section>
 </div>

 </main><Footer showGeneralEmail/></>)}
