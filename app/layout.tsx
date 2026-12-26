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
export const metadata:Metadata={icons:{icon:[{url:'/branding/ucxo-tab-icon-2026-12.svg',type:'image/svg+xml'},{url:'/branding/ucxo-tab-icon-2026-12-192.png',type:'image/png',sizes:'192x192'},{url:'/branding/ucxo-tab-icon-2026-12-512.png',type:'image/png',sizes:'512x512'}],shortcut:'/favicon.ico',apple:{url:'/branding/ucxo-apple-icon-2026-12.png',sizes:'180x180'}}};
export default async function RootLayout({children}:{children:React.ReactNode}){const locale=await requestLocale(),messages=await getCatalogue(locale);return <html lang={locale} suppressHydrationWarning dir={localeInfo(locale)?.dir as 'rtl'|'ltr'}><body><SiteLoader/><LocaleProvider locale={locale} messages={messages}>{children}</LocaleProvider></body></html>;}
