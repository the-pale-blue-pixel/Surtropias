'use client';
import {useEffect,useState} from 'react';
export default function ScrollTop(){const[visible,setVisible]=useState(false);useEffect(()=>{const check=()=>setVisible(scrollY>120);addEventListener('scroll',check,{passive:true});check();return()=>removeEventListener('scroll',check)},[]);return <button className={`scroll-top ${visible?'visible':''}`} onClick={()=>scrollTo({top:0,behavior:'smooth'})} aria-label="Volver arriba">↑</button>}
