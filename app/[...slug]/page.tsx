'use client';
import {usePathname} from 'next/navigation';
import Header from '../Header';
import './placeholder.css';
const names:Record<string,string>={'/experiencias/residencia':'Residencia','/experiencias/seminario':'Seminario','/archivo/bitacora-i':'Bitácora I','/archivo/bitacora-ii':'Bitácora II','/alianzas':'Alianzas'};
export default function Placeholder(){const path=usePathname();return <main className="placeholder-shell"><Header/><section className="placeholder"><span>Próximamente</span><h1>{names[path]||'Surtropías'}</h1><p>Esta página está preparada para incorporar sus contenidos.</p></section></main>}
