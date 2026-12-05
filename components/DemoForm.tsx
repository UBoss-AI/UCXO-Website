'use client';
import {useEffect,useRef,useState} from 'react';
import {useTranslation} from '@/i18n/LocaleProvider';
import {useLocalize} from '@/i18n/LocaleProvider';
import type {FormEvent} from 'react';
import {ArrowRight,ArrowUpRight,CalendarDays,Check,LoaderCircle,RotateCcw} from 'lucide-react';
import {buildDemoEmail} from './demo-email';

export default function DemoForm(){
 const localize=useLocalize();
 const {t,locale}=useTranslation();
 const [state,setState]=useState<'idle'|'sending'|'success'|'error'>('idle');
 const [error,setError]=useState('');
 const success=useRef<HTMLDivElement>(null);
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
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();if(state==='sending')return;
  const form=event.currentTarget,data=new FormData(form);
  const details=Object.fromEntries(Array.from(data.entries()).map(([key,value])=>[key,String(value).trim()]));
  setState('sending');setError('');
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
  try{
   const response=await fetch('/api/demo-request/',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...details,locale}),signal:controller.signal});
   const result=await response.json().catch(()=>({}));
   // Until the server's mailbox and database are configured it answers 503: fall back to an email draft so the request is not lost.
   if(response.status===503){setState('idle');window.location.href=buildDemoEmail(details,t).href;return;}
   if(!response.ok||result.ok!==true)throw new Error(response.status===429?'rate-limited':'failed');
   form.reset();setPreferredTime('');
   setState('success');requestAnimationFrame(()=>success.current?.focus());
  }catch(failure){
   setState('error');
   setError(failure instanceof Error&&failure.message==='rate-limited'?'Too many requests. Please wait a few minutes and try again.':'Your request could not be sent. Please try again, or email sales@ubossai.com. Your details are still here.');
  }finally{clearTimeout(timeout);}
 }
 if(state==='success')return localize(<div className="demo-success" ref={success} tabIndex={-1} role="status"><span className="demo-success-icon"><Check size={29}/></span><span className="eyebrow">REQUEST RECEIVED</span><h3>Thank you. We’ve received your demo request.</h3><p>Our team will reply by email to arrange your demo.</p><a href="/#platform">Explore the platform<ArrowUpRight size={15}/></a><button type="button" onClick={()=>setState('idle')}><RotateCcw size={13}/>Send another request</button></div>);
 return localize(<form onInvalid={event=>{const field=event.target as HTMLInputElement;field.setCustomValidity(t(field.validity.valueMissing?'Please complete this field.':field.validity.typeMismatch?'Please enter a valid email address.':'Please check this value.'));}} onInput={event=>(event.target as HTMLInputElement).setCustomValidity('')} onSubmit={submit} className="demo-form" aria-label="Request a UCXO demo" aria-busy={state==='sending'}>
  <p className="demo-required">Fields marked <span>*</span> are required.</p>
  <fieldset disabled={state==='sending'}><legend className="sr-only">Your contact and company details</legend>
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
   {state==='error'&&<p className="demo-error" role="alert">{error} <a href="mailto:sales@ubossai.com">sales@ubossai.com<ArrowUpRight size={12}/></a></p>}
   <button type="submit" className="demo-submit">{state==='sending'?<>Sending your request<LoaderCircle className="demo-spinner" size={18} aria-hidden="true"/></>:<>Request my demo<ArrowRight size={18}/></>}</button>
  </fieldset>
 </form>);
}
