import type {Metadata} from 'next';
import './globals.css';
import './responsive.css';
import '@/i18n/localization.css';
import './refresh.css';
import {LocaleProvider} from '@/i18n/LocaleProvider';
import {getCatalogue,requestLocale} from '@/i18n/server';
import {localeInfo} from '@/i18n/registry';
import {SiteLoader} from '@/components/UcxoLoader';
export const dynamic='force-dynamic';
export const metadata:Metadata={icons:{icon:[{url:'/branding/ucxo-mark.svg',type:'image/svg+xml'},{url:'/branding/ucxo-icon-192.png',type:'image/png',sizes:'192x192'},{url:'/branding/ucxo-icon-512.png',type:'image/png',sizes:'512x512'}],apple:'/branding/ucxo-icon-192.png'}};
export default async function RootLayout({children}:{children:React.ReactNode}){const locale=await requestLocale(),messages=await getCatalogue(locale);return <html lang={locale} suppressHydrationWarning dir={localeInfo(locale)?.dir as 'rtl'|'ltr'}><body><SiteLoader/><LocaleProvider locale={locale} messages={messages}>{children}</LocaleProvider></body></html>;}
