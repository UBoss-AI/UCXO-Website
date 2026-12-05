'use client';
import {useEffect,useState} from 'react';
import {useTranslation} from '@/i18n/LocaleProvider';
import {useLocalize} from '@/i18n/LocaleProvider';
import type {FormEvent} from 'react';
import {ArrowRight,CalendarDays} from 'lucide-react';
import {buildDemoEmail} from './demo-email';

export default function DemoForm(){
 const localize=useLocalize();
 const {t}=useTranslation();
 const [today,setToday]=useState('');
 const [timeZone,setTimeZone]=useState('');
 const [preferredTime,setPreferredTime]=useState('');
 useEffect(()=>{
  const date=new Date();
  setToday([date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-'));
  setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  try{const interest=new URLSearchParams(window.location.search).get('interest');const interestField=document.querySelector<HTMLSelectElement>('.demo-form [name=interest]');if(interestField&&(interest==='pilot'||interest==='partner'))interestField.value=interest;const saved=JSON.parse(sessionStorage.getItem('ucxo-demo-draft')??'null');if(saved){const form=document.querySelector<HTMLFormElement>('.demo-form');for(const[key,value]of Object.entries(saved)){const input=form?.elements.namedItem(key);if(input instanceof HTMLInputElement||input instanceof HTMLTextAreaElement||input instanceof HTMLSelectElement)input.value=String(value);}
   if(typeof saved.preferred_time==='string')setPreferredTime(saved.preferred_time);
   sessionStorage.removeItem('ucxo-demo-draft');}}catch{}},[]);
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  const data=new FormData(event.currentTarget);if(data.get('_honey'))return;
  const details=Object.fromEntries(Array.from(data.entries()).map(([key,value])=>[key,String(value).trim()]));
  const email=buildDemoEmail(details,t);
  window.location.href=email.href;
 }
 return localize(<form onInvalid={event=>{const field=event.target as HTMLInputElement;field.setCustomValidity(t(field.validity.valueMissing?'Please complete this field.':field.validity.typeMismatch?'Please enter a valid email address.':'Please check this value.'));}} onInput={event=>(event.target as HTMLInputElement).setCustomValidity('')} onSubmit={submit} className="demo-form" aria-label="Request a UCXO demo">
  <p className="demo-required">Fields marked <span>*</span> are required.</p>
  <fieldset><legend className="sr-only">Your contact and company details</legend>
   <div className="demo-fields"><label>First name <span>*</span><input name="first_name" autoComplete="given-name" placeholder="Alex" required maxLength={80}/></label><label>Last name <span>*</span><input name="last_name" autoComplete="family-name" placeholder="Morgan" required maxLength={80}/></label></div>
   <label>Work email <span>*</span><input type="email" name="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254}/></label>
   <div className="demo-fields"><label>Company <span>*</span><input name="company" autoComplete="organization" placeholder="Company name" required maxLength={160}/></label><label>Job title <span>*</span><input name="job_title" autoComplete="organization-title" placeholder="Your role" required maxLength={120}/></label></div>
   <div className="demo-fields"><label>Company size <span>*</span><select name="company_size" required defaultValue=""><option value="" disabled>Select team size</option>{['1–50','51–200','201–500','501–1,000','1,001–5,000','5,001–10,000','10,000+'].map(size=><option key={size}>{size}</option>)}</select></label><label>Country <span>*</span><input name="country" autoComplete="country-name" placeholder="Your country" required maxLength={100}/></label></div>
   <div className="demo-fields"><label>I’m interested in<select name="interest" defaultValue="demo"><option value="demo">A demo</option><option value="pilot">A 30-day pilot</option><option value="partner">A partnership</option></select></label><label>Current ERP<select name="erp" defaultValue=""><option value="">Select if applicable</option><option value="SAP">SAP</option><option value="Oracle">Oracle</option><option value="Other ERP">Other ERP</option><option value="No ERP">No ERP</option></select></label></div>
   <label>What would you like to achieve? <small>Optional</small><textarea name="goals" rows={3} maxLength={3000} placeholder="A workflow to improve, a goal to reach, or a challenge to solve…"/></label>
   <fieldset className="demo-availability" aria-describedby="demo-availability-help">
    <legend><CalendarDays size={17} aria-hidden="true"/> Preferred demo date and time</legend>
    <p id="demo-availability-help">If you have a preferred date and time, add them here. We’ll confirm availability by email.</p>
    <div className="demo-fields">
     <label>Preferred date<input type="date" name="preferred_date" min={today||undefined} required={Boolean(preferredTime)}/></label>
     <label>Preferred time<input type="time" name="preferred_time" value={preferredTime} onChange={event=>setPreferredTime(event.target.value)}/></label>
    </div>
    {timeZone&&<p className="demo-time-zone" data-i18n-text-ready>{t('Time zone: {value}').replace('{value}',timeZone)}</p>}
    <input type="hidden" name="time_zone" value={timeZone}/>
   </fieldset>
   <label className="demo-honey" aria-hidden="true">Leave this empty<input name="_honey" tabIndex={-1} autoComplete="off"/></label>
   <p className="demo-data-note">We’ll use your details to respond to your demo request. Please avoid including confidential information. <a href="/privacy/">Privacy policy</a></p>
   <button type="submit" className="demo-submit">Request my demo<ArrowRight size={18}/></button>   <p className="demo-form-footnote">Opens your email app with your details prefilled.</p>
  </fieldset>
 </form>);
}
