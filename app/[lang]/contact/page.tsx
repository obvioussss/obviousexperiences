import {pageMetadata} from '@/lib/experience/seo';
import {notFound} from 'next/navigation';
import {copy,isLang,isProduct,origin} from '@/lib/experience/content';
import {Header,Footer} from '@/components/experience/Shell';
import Enquiry from '@/components/experience/Enquiry';
export async function generateMetadata({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return isLang(lang)?pageMetadata(lang,'/contact',copy[lang].contact,copy[lang].requestIntro):{}}
export default async function Contact({params,searchParams}:{params:Promise<{lang:string}>;searchParams:Promise<{experience?:string}>}){const {lang}=await params;const {experience}=await searchParams;if(!isLang(lang))notFound();return <><Header lang={lang} path={`/contact${experience&&isProduct(experience)?'?experience='+experience:''}`}/><main id="main" className="contact-page section-pad"><div className="contact-heading"><p className="eyebrow">{lang==='fr'?'IMAGINONS LA SUITE':'LET’S IMAGINE WHAT’S NEXT'}</p><h1>{copy[lang].request}</h1><p>{copy[lang].requestIntro}</p></div><Enquiry lang={lang} experience={experience&&isProduct(experience)?experience:undefined}/></main><Footer lang={lang}/></>}
