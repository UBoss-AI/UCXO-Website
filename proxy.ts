import {NextResponse,type NextRequest} from 'next/server';
import {localeInfo,localeHref,parseLocalePath} from './i18n/registry';
const routes=new Set(['/','/how-it-works/','/book-a-demo/','/privacy/','/localized-404/']);
export function proxy(request:NextRequest){
 const pathname=request.nextUrl.pathname,explicit=localeInfo(pathname.split('/')[1]),saved=request.cookies.get('ucxo-language')?.value;
 const respond=(response:NextResponse)=>response;
 if(!explicit&&saved&&saved!=='en'&&localeInfo(saved)&&pathname!=='/localized-404/'){
  const url=request.nextUrl.clone();url.pathname=localeHref(saved,pathname);const response=NextResponse.redirect(url);response.headers.set('Cache-Control','private, no-store');return response;
 }
 const parsed=parseLocalePath(pathname),normalized=parsed.path.endsWith('/')?parsed.path:parsed.path+'/';
 if(!routes.has(normalized)){const url=request.nextUrl.clone();url.pathname='/localized-404/';url.searchParams.set('locale',parsed.locale);return respond(NextResponse.rewrite(url));}
 const headers=new Headers(request.headers);headers.set('x-ucxo-locale',parsed.locale);return respond(NextResponse.next({request:{headers}}));
}
export const config={matcher:['/((?!_next/|api/|branding/|partners/|product-previews/|narration/|app-qr/|sitemap.xml|robots.txt|favicon.ico).*)']};