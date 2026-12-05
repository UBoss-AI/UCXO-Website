import type {Metadata} from 'next';
import {getCatalogue,requestLocale} from './server';
import {locales,localeHref} from './registry';

const origin='https://ucxo.ai';
const home={
 title:'UCXO.ai — Holistic Agentic AI Platform for Business',
 description:'UCXO.ai is an agentic AI platform for business. Manage SOPs and documents, automate approval workflows, and connect digital forms and records.',
};
const social={title:'UCXO.ai™ — A Holistic Agentic AI Platform by UBOSS AI™'};
const pages:Record<string,{title:string;description:string}>={
 '/book-a-demo/':{title:'Book a demo — UCXO.ai™',description:'Request a UCXO.ai™ demo or a 30-day pilot and bring a workflow from your business.'},
 '/how-it-works/':{title:'How it works — UCXO.ai™',description:'Follow one business objective from a proposed workflow to human approval and a reviewed outcome.'},
 '/carousel-preview/':{title:'Four homepage previews — UCXO',description:'Four proposed homepage cards. Real software screens, clear explanations, and a closer look at each part of UCXO.'},
 '/privacy/':{title:'Privacy policy — UCXO.ai™',description:'Learn how the UCXO.ai™ website handles demo enquiries and language preferences.'},
};

export async function pageMetadata(path:string):Promise<Metadata>{
 const locale=await requestLocale(),messages=await getCatalogue(locale);
 const copy=pages[path]??home;
 const title=messages[copy.title],description=messages[copy.description];
 const socialTitle=path==='/'?messages[social.title]:title;
 if(!title||!description||!socialTitle)throw Error('Missing localized metadata');
 const canonical=origin+localeHref(locale,path);
 return {title,description,robots:path==='/carousel-preview/'?{index:false,follow:false}:undefined,
  alternates:{canonical,languages:Object.fromEntries([...locales.map(l=>[l.code,origin+localeHref(l.code,path)]),['x-default',origin+path]])},
  openGraph:{title:socialTitle,description,url:canonical},twitter:{card:'summary',title:socialTitle,description}};
}
