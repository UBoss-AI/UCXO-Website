'use client';
import {useLocalize} from '@/i18n/LocaleProvider';
import {useId} from 'react';
import './partners.css';
import {publicHttpsUrl} from './public-links';

const partners=[
 {name:'SPM Medicare',context:'SOPs, approvals, and training',caseStudy:process.env.NEXT_PUBLIC_UCXO_SPM_CASE_STUDY,image:'/partners/spm.jpeg',width:558,height:549,key:'spm'},
 {name:'Tianum Lifecare',context:'',caseStudy:process.env.NEXT_PUBLIC_UCXO_TIANUM_CASE_STUDY,image:'/partners/tianum-lifecare.jpeg',width:358,height:327,key:'tianum'},
] as const;

export default function Partners(){const localize=useLocalize();
 const id=useId().replace(/[^a-zA-Z0-9]/g,''),spm=`partner-spm-${id}`,tianum=`partner-tianum-${id}`;
 // Two partners read better as a static row than as a scrolling marquee; switch back to a marquee once there are many more logos.
 return localize(<section className="partner-strip section-wrap" id="partners" aria-labelledby="partners-heading">
  <svg className="partner-filter-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
   <filter id={spm} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 -4 0 0 3.8"/><feComposite in2="SourceGraphic" operator="in"/></filter>
   <filter id={tianum} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 3 0 0 -1"/></filter>
  </defs></svg>
  <h2 id="partners-heading">Our partners</h2>
  <ul className="partner-row" aria-label="UCXO partners">{partners.map(partner=>{
    const href=publicHttpsUrl(partner.caseStudy);
    return <li key={partner.key}>
     <img src={partner.image} width={partner.width} height={partner.height} alt="" loading="lazy" draggable={false} style={{filter:`url(#${partner.key==='spm'?spm:tianum})`}}/>
     <p><strong>{partner.name}</strong>{partner.context&&<span>{partner.context}</span>}{href&&<a href={href}>Read the case study</a>}</p>
    </li>;
  })}</ul>
 </section>);
}
