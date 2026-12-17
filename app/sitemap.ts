import type {MetadataRoute} from 'next';
import {origin,productIds,type Lang} from '@/lib/experience/content';
import {guides} from '@/lib/experience/editorial';
import {editorialUpdated,isPreview} from '@/lib/experience/seo';
// Actual editorial changes to both language versions. Keep guide publication dates separate.
const revisedPaths = ['', '/portal', '/fresques', '/magic-mirror', '/contact', '/trio'];
export default function sitemap():MetadataRoute.Sitemap{
 if(isPreview)return [];
 const paths=['',...productIds.map(id=>`/${id}`),'/contact','/confidentialite','/trio','/guides',...guides.fr.map(g=>`/guides/${g.slug}`)];
 return (['fr','en'] as Lang[]).flatMap(lang=>paths.map(path=>({url:`${origin}/${lang}${path}`,lastModified:path==='/confidentialite'?'2026-12-17':revisedPaths.includes(path)?'2026-12-16':editorialUpdated,alternates:{languages:{fr:`${origin}/fr${path}`,en:`${origin}/en${path}`,'x-default':`${origin}/fr${path}`}}})));
}
