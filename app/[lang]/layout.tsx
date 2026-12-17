import {origin,isLang} from '@/lib/experience/content';
import {isPreview} from '@/lib/experience/seo';
import '../seo-editorial.css';
import type { Metadata } from 'next';
import '../globals.css';
import '../art-direction.css';
import '../home-editorial.css';
import '../mobius-direction.css';
import {Audience} from '@/components/audience/Choice';
export const metadata: Metadata = { metadataBase:new URL(origin), title:{default:'Obvious Experiences',template:'%s — Obvious Experiences'},description:'Des expériences artistiques participatives pour vos événements.', icons:{icon:'/favicon.svg'},robots:isPreview?{index:false,follow:false}:undefined};
export function generateStaticParams(){return [{lang:'fr'},{lang:'en'}]}
export default async function RootLayout({children,params}:{children:React.ReactNode;params:Promise<{lang:string}>}) {const {lang}=await params;return <html lang={isLang(lang)?lang:'fr'}><body>{children}{isLang(lang)&&(process.env.VERCEL_ENV==='production'||(!process.env.VERCEL&&process.env.AUDIENCE_LOCAL==='1'))&&<Audience fr={lang==='fr'}/>}</body></html>}
