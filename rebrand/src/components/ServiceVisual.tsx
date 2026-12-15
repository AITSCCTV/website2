'use client';
import {useEffect,useRef,useState} from 'react';
import {BASE,services} from '@/lib/landing';

const images=['cctv','smart-home','access-control','network','internet','solar','cctv-rental'];
export default function ServiceVisual({service,autoplay,resetKey,fallback,en}:{service:number|null;autoplay:boolean;resetKey:number;fallback:number;en:boolean}){
 const [index,setIndex]=useState(0),[fading,setFading]=useState(false);
 const current=useRef(0),figure=useRef<HTMLElement>(null);
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let interval:ReturnType<typeof setInterval>|undefined,transition:ReturnType<typeof setTimeout>|undefined,visible=false;
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});
  if(figure.current)observer.observe(figure.current);
  images.forEach(name=>{const image=new Image();image.src=`${BASE}/images/services/${name}.webp`});
  const change=(next:number)=>{
   clearTimeout(transition);
   if(reduced.matches||next===current.current){current.current=next;setIndex(next);setFading(false);return}
   setFading(true);
   transition=setTimeout(()=>{current.current=next;setIndex(next);setFading(false)},350);
  };
  const start=()=>{
   clearInterval(interval);clearTimeout(transition);setFading(false);
   change(service??(autoplay?0:fallback));
   if(service===null&&autoplay&&!reduced.matches)interval=setInterval(()=>{
    if(visible&&!document.hidden&&!figure.current?.matches(':focus-within'))change((current.current+1)%images.length);
   },4500);
  };
  start();reduced.addEventListener('change',start);
  return()=>{clearInterval(interval);clearTimeout(transition);observer.disconnect();reduced.removeEventListener('change',start)};
 },[service,autoplay,resetKey,fallback]);
 return <figure ref={figure} className="service-visual" data-service={index} data-mode={service!==null?'selected':autoplay?'loop':'filtered'}>
  <img className={fading?'is-fading':''} src={`${BASE}/images/services/${images[index]}.webp`} width={1200} height={800} alt={`${services[index][en?0:1]} — ${en?'service illustration':'ภาพประกอบบริการ'}`} loading="lazy"/>
  <figcaption><span>{String(index+1).padStart(2,'0')} / {services[index][en?0:1]}</span><span>{en?'Service illustration':'ภาพประกอบบริการ'}</span></figcaption>
 </figure>;
}
