'use client';
import {usePathname} from 'next/navigation';

export default function Header(){
  const path=usePathname();
  const active=(href:string)=>href==='/'?path==='/':path.startsWith(href);
  return <header className="site-header"><a className="brand" href="./" aria-label="Red Surtropías, inicio"><img src="/assets/logo-negro.png" alt="Red Surtropías"/></a><nav aria-label="Navegación principal">
    <a className={active('/')?'active-link':''} href="./">Inicio</a><a className={active('/quienes-somos')?'active-link':''} href="/quienes-somos">¿Quiénes somos?</a>
    <div className={`menu-group ${active('/experiencias')?'active-link':''}`}><button type="button">Experiencias <span>⌄</span></button><div className="submenu experiences-submenu"><a href="/experiencias/residencia">Residencias</a><div className="nested-group"><button type="button">Seminarios <span>›</span></button><div className="nested-submenu"><a href="/experiencias/seminario">Seminario 2025</a><a href="/experiencias/experiencia-2022">Experiencia 2022</a></div></div></div></div>
    <a className={active('/archivo')?'active-link':''} href="/archivo">Archivo</a><a className={active('/alianzas')?'active-link':''} href="/alianzas">Alianzas</a><a className={active('/contacto')?'active-link':''} href="/contacto">Contacto</a>
  </nav></header>
}
