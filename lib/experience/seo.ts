import type {Metadata} from 'next';
import {origin, products, type Lang, type ProductId} from './content';
export const isPreview = process.env.VERCEL_ENV === 'preview';
// Editorial revision date, not the build/deployment date. Update only for substantive edits.
export const editorialUpdated = '2026-12-03';
export const titles = {
 fr:{home:'Animation événementielle IA pour entreprises',portal:'Portal, vidéo IA interactive pour événements',fresques:'Fresque collaborative IA pour événements','magic-mirror':'Magic Mirror, miroir IA pour événements'},
 en:{home:'Interactive AI art for corporate events',portal:'Portal, live AI video for events',fresques:'Collaborative AI mural for events','magic-mirror':'Magic Mirror, AI mirror for events'}
};
export const descriptions = {
 fr:{home:'Pour un salon ou une soirée d’entreprise, vos invités créent une vidéo en direct, composent une fresque ou transforment leur reflet avec Obvious.',portal:'Au micro ou sur téléphone, vos invités font évoluer une vidéo IA en direct. Découvrez Portal par Obvious et le stand Microsoft à VivaTech Paris.',fresques:'Vos invités prolongent une image sur tablette ou ordinateur. Explorez la démo de fresque collective et les exemples de directions artistiques.','magic-mirror':'Face à la caméra, vos invités transforment leur reflet en vidéo. Magic Mirror propose 20 styles et un texte modifiable pour créer un autre univers.'},
 en:{home:'Explore AI event entertainment by Obvious. Guests shape a live video with words, build a collaborative mural or transform their reflection.',portal:'Guests shape live AI video with a microphone or phone. Explore Portal by Obvious, including its use on the Microsoft stand at VivaTech Paris.',fresques:'Guests build a collective artwork on tablets or computers. Try the collaborative AI mural demo and explore visual styles for your event.','magic-mirror':'Guests transform their reflection on screen with Magic Mirror by Obvious. Choose from 20 saved styles or write a custom prompt for your event.'}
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
