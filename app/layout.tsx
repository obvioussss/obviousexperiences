import {origin} from '@/lib/experience/content';
import type { Metadata } from 'next';
import './globals.css';
import './art-direction.css';
import './home-editorial.css';
import './mobius-direction.css';
export const metadata: Metadata = { metadataBase:new URL(origin), title:{default:'Obvious Experiences',template:'%s — Obvious Experiences'},description:'Des expériences artistiques participatives pour vos événements.', icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fr"><body>{children}</body></html>}
