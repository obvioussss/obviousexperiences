import type {MetadataRoute} from 'next';
import {origin} from '@/lib/experience/content';
import {isPreview} from '@/lib/experience/seo';
export default function robots():MetadataRoute.Robots{
 if(isPreview)return {rules:{userAgent:'*',disallow:'/'}};
 return {rules:[{userAgent:'*',allow:'/',disallow:'/api/'},{userAgent:['OAI-SearchBot','ChatGPT-User','PerplexityBot','Perplexity-User','Claude-SearchBot','Claude-User'],allow:'/',disallow:'/api/'},{userAgent:['GPTBot','ClaudeBot','Google-Extended'],disallow:'/'}],sitemap:`${origin}/sitemap.xml`,host:origin};
}
