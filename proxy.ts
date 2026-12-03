import {NextResponse,type NextRequest} from 'next/server';
import {origin} from './lib/experience/content';
export function proxy(request:NextRequest){
 const host=request.headers.get('host')?.split(':')[0];
 if(process.env.VERCEL_ENV==='production'&&(host==='www.obvious-experiences.com'||host?.endsWith('.vercel.app'))){
  return NextResponse.redirect(new URL(request.nextUrl.pathname+request.nextUrl.search,origin),308);
 }
 const response=NextResponse.next();
 if(process.env.VERCEL_ENV==='preview')response.headers.set('X-Robots-Tag','noindex, nofollow');
 return response;
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico|api/).*)']};
