import type {Metadata} from 'next';
import {origin, products, type Lang, type ProductId} from './content';
export const isPreview = process.env.VERCEL_ENV === 'preview';
// Editorial revision date, not the build/deployment date. Update only for substantive edits.
export const editorialUpdated = '2026-12-03';
export const titles = {
 fr:{home:'Expériences artistiques IA pour vos événements',portal:'Portal — installation vidéo IA interactive',fresques:'Fresques artistiques collaboratives pour événements','magic-mirror':'Magic Mirror — miroir interactif IA pour événements'},
 en:{home:'Interactive AI art experiences for events',portal:'Portal — interactive AI video installation',fresques:'Collaborative AI art murals for events','magic-mirror':'Magic Mirror — interactive AI mirror for events'}
};
export const descriptions = {
 fr:{home:'Portal, fresques collaboratives et Magic Mirror : trois expériences artistiques participatives imaginées par le trio Obvious pour vos événements.',portal:'Vos invités créent une vidéo IA en temps réel au micro ou via une webapp sur téléphone. Découvrez les modes, la modération et la personnalisation de Portal.',fresques:'À partir d’une image initiale, vos invités composent une fresque artistique avec l’IA. Explorez la démo, les exemples et la personnalisation pour votre événement.','magic-mirror':'Transformez votre reflet avec Magic Mirror : une expérience vidéo IA, 20 styles et des prompts personnalisables pour imaginer l’univers de votre événement.'},
 en:{home:'Portal, collaborative murals and Magic Mirror: three participatory AI art experiences created by the Obvious trio for your events.',portal:'Guests shape real-time AI video through a microphone or phone web app. Explore Portal’s interaction modes, moderation and visual customisation.',fresques:'Starting from an initial image, guests create a collaborative AI artwork. Explore the demo, examples and artistic direction for your event.','magic-mirror':'Transform your reflection with Magic Mirror: one AI video experience, 20 styles and customisable prompts to shape the visual world of your event.'}
};
export function pageMetadata(lang:Lang,path:string,title:string,description:string,image='/media/home/portal.webp'):Metadata{
 const url=`${origin}/${lang}${path}`;
 return {title:{absolute:`${title} — Obvious Experiences`},description,alternates:{canonical:url,languages:{fr:`${origin}/fr${path}`,en:`${origin}/en${path}`,'x-default':`${origin}/fr${path}`}},robots:isPreview?{index:false,follow:false}:undefined,openGraph:{type:'website',url,siteName:'Obvious Experiences',title,description,locale:lang==='fr'?'fr_FR':'en_GB',alternateLocale:lang==='fr'?'en_GB':'fr_FR',images:[{url:image,alt:title}]},twitter:{card:'summary_large_image',title,description,images:[image]}};
}
export function productMetadata(lang:Lang,id:ProductId){return pageMetadata(lang,`/${id}`,titles[lang][id],descriptions[lang][id],`/media/home/${id}.webp`)}
export const organization = {'@type':'Organization','@id':`${origin}/#obvious`,name:'Obvious',url:'https://www.obvious-art.com/',sameAs:['https://www.obvious-art.com/about-us'],description:'Trio d’artistes explorant l’intelligence artificielle comme outil de création.',email:'hello.obvious@gmail.com'};
export function siteSchema(lang:Lang){return {'@context':'https://schema.org','@graph':[organization,{'@type':'WebSite','@id':`${origin}/#website`,url:origin,name:'Obvious Experiences',inLanguage:['fr','en'],publisher:{'@id':`${origin}/#obvious`},description:descriptions[lang].home}]}}
export function breadcrumbs(lang:Lang,items:{name:string;path:string}[]){return {'@type':'BreadcrumbList',itemListElement:[{name:lang==='fr'?'Accueil':'Home',path:''},...items].map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:`${origin}/${lang}${item.path}`}))}}
export function serviceSchema(lang:Lang,id:ProductId){return {'@context':'https://schema.org','@graph':[organization,{'@type':'Service','@id':`${origin}/${lang}/${id}#service`,url:`${origin}/${lang}/${id}`,name:products[id].name[lang],serviceType:titles[lang][id],description:descriptions[lang][id],image:`${origin}/media/home/${id}.webp`,provider:{'@id':`${origin}/#obvious`}},breadcrumbs(lang,[{name:products[id].name[lang],path:`/${id}`}])]}}
