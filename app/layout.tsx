import type { Metadata } from 'next';
import './globals.css';
import './contact.css';
import './overrides.css';
import './system-polish.css';
import './final-fixes.css';
import './selection.css';
import './contacto/latest.css';
import './navigation-final.css';
import CursorField from './CursorField';
import ScrollTop from './ScrollTop';
export const metadata: Metadata = { title:'Red Surtropías', description:'Red de espacios culturales del centro sur y extremo austral de Chile.', icons:{icon:[{url:'/assets/favicon-black.png',media:'(prefers-color-scheme: light)'},{url:'/assets/favicon-white.png',media:'(prefers-color-scheme: dark)'}]}, openGraph:{title:'Red Surtropías',description:'Red de espacios culturales del centro sur y extremo austral de Chile.',images:['/assets/encuentro.jpg']} };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es"><body><CursorField/>{children}<ScrollTop/></body></html>}
