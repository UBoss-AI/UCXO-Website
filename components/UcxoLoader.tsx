'use client';

import {useId} from 'react';
import './ucxo-loader.css';

/* The UCXO loader (logo round 6, direction J "U + C = O"): the U fades in, then the C,
   then the spark in the middle pops. One cycle is 2.4s. Decorative only, so it is hidden
   from screen readers; whatever uses it should say in text what is loading if needed. */
export default function UcxoLoader({size=56,tile=false,className=''}:{size?:number;tile?:boolean;className?:string}){
  const id=useId().replace(/:/g,'');
  const svg=(
    <svg className="ucxo-loader-mark" viewBox="6 4 110 110" width={size} height={size} fill="none" strokeWidth={20} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}u`} gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="100" y2="100"><stop offset="0" stopColor="#8F63FF"/><stop offset="1" stopColor="#4B24C9"/></linearGradient>
        <linearGradient id={`${id}c`} gradientUnits="userSpaceOnUse" x1="100" y1="20" x2="20" y2="100"><stop offset="0" stopColor="#F29BFF"/><stop offset="1" stopColor="#9B5BFF"/></linearGradient>
      </defs>
      <path className="ul-u" d="M20 20V74A26 26 0 0 0 46 100H74A26 26 0 0 0 100 74V20" stroke={`url(#${id}u)`}/>
      <path className="ul-c" d="M100 20H46A26 26 0 0 0 20 46V74A26 26 0 0 0 46 100H100" stroke={`url(#${id}c)`} opacity="0.8"/>
      <g transform="rotate(45 60 60)"><path className="ul-spark" d="M60 41C62 54 66 58 79 60C66 62 62 66 60 79C58 66 54 62 41 60C54 58 58 54 60 41Z" fill="#FFFFFF" stroke="none"/></g>
    </svg>
  );
  if(!tile)return <span className={`ucxo-loader ${className}`}>{svg}</span>;
  return <span className={`ucxo-loader ucxo-loader-tile ${className}`} style={{width:size*1.57,height:size*1.57,borderRadius:size*.39}}>{svg}</span>;
}

/* Full-screen loader shown while the site first opens. It is in the server HTML, so it
   appears at once; it fades out when the page has loaded and has played one U → C → spark
   sequence. It shows on every page load, and again straight away when the visitor moves
   to another page or language of the site, so every page change shows it. */
export function SiteLoader(){
  const script=`(function(){var d=document.documentElement,t0=Date.now();var hide=function(){var w=Math.max(0,1700-(Date.now()-t0));setTimeout(function(){d.classList.add('ucxo-splash-done')},w)};if(document.readyState==='complete')hide();else window.addEventListener('load',hide);setTimeout(function(){d.classList.add('ucxo-splash-done')},5000);window.ucxoShowLoader=function(){d.classList.add('ucxo-leaving')};document.addEventListener('click',function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target&&a.target!=='_self'||a.hasAttribute('download'))return;var u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname===location.pathname&&u.search===location.search)return;if(/\\.(pdf|zip|png|jpe?g|webp|svg|mp4|mp3)$/i.test(u.pathname))return;d.classList.add('ucxo-leaving')});window.addEventListener('pageshow',function(e){d.classList.remove('ucxo-leaving');if(e.persisted){d.classList.remove('ucxo-splash-done');t0=Date.now();hide()}});})();`;
  return <>
    <div className="site-loader" aria-hidden="true"><UcxoLoader size={56} tile/></div>
    <script dangerouslySetInnerHTML={{__html:script}}/>
  </>;
}
