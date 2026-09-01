import type { Metadata } from 'next';
import './globals.css';
import './contact.css';
import './overrides.css';
import './system-polish.css';
import './final-fixes.css';
import './selection.css';
import './contacto/latest.css';
import './navigation-final.css';
import './pages-paths.css';
import './home-editorial.css';
import CursorField from './CursorField';
import ScrollTop from './ScrollTop';
const basePath=process.env.NEXT_PUBLIC_BASE_PATH??'';
export const metadata: Metadata = { title:'Red Surtropías', description:'Red de espacios culturales del centro sur y extremo austral de Chile.', icons:{icon:[{url:`${basePath}/assets/favicon-black.png`,media:'(prefers-color-scheme: light)'},{url:`${basePath}/assets/favicon-white.png`,media:'(prefers-color-scheme: dark)'}]}, openGraph:{title:'Red Surtropías',description:'Red de espacios culturales del centro sur y extremo austral de Chile.',images:[`${basePath}/assets/encuentro.jpg`]} };
export default function RootLayout({children}:{children:React.ReactNode}){const style={'--fondo-image':`url("${basePath}/assets/fondo.png")`,'--flores-image':`url("${basePath}/assets/flores.png")`} as React.CSSProperties;return <html lang="es"><head><base href={`${basePath}/`}/></head><body style={style}><CursorField/>{children}<ScrollTop/></body></html>}
