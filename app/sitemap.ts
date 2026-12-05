import type {MetadataRoute} from 'next';
import {locales,localeHref} from '@/i18n/registry';
export default function sitemap():MetadataRoute.Sitemap{return locales.flatMap(l=>['/','/how-it-works/','/book-a-demo/','/privacy/'].map(path=>({url:'https://ucxo.ai'+localeHref(l.code,path)})));}
