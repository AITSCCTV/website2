'use client';
import {useEffect,useRef,useState} from 'react';
import {BASE,services} from '@/lib/landing';
import {translate,type Language} from '@/lib/i18n';

const images=['cctv','smart-home','access-control','network','internet','solar','cctv-rental'];
const DISPLAY_MS=4500,FADE_MS=350;
export default function ServiceVisual({service,sequence,resetKey,onSlideChange,language}:{service:number|null;sequence:number[];resetKey:number;onSlideChange:(index:number)=>void;language:Language}){
 const t=translate(language);
 const [index,setIndex]=useState(sequence[0]),[fading,setFading]=useState(false);
 const figure=useRef<HTMLElement>(null),paused=useRef(false);
 const [isPaused,setPaused]=useState(false);
 const sequenceKey=sequence.join(',');
 useEffect(()=>{
  const order=sequenceKey.split(',').map(Number),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const showcase=figure.current?.closest<HTMLElement>('.service-showcase');
  let position=Math.max(0,order.indexOf(service??order[0])),elapsed=0,phase:'display'|'fade'='display',frame=0,last=0,visible=false;
  const progress=(value:number)=>showcase?.style.setProperty('--service-progress',String(value));
  const show=()=>{setIndex(order[position]);onSlideChange(order[position])};
  const reset=()=>{elapsed=0;phase='display';last=0;setFading(false);progress(reduced.matches||order.length===1?1:0);show()};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0});
  if(showcase)observer.observe(showcase);
  const preloadNext=()=>{if(!reduced.matches&&order.length>1){const image=new Image();image.src=`${BASE}/images/services/${images[order[(position+1)%order.length]]}.webp`}};
  const tick=(now:number)=>{
   const delta=last?Math.min(now-last,100):0;last=now;
   if(visible&&!document.hidden&&!reduced.matches&&!paused.current&&order.length>1){
    elapsed+=delta;
    if(phase==='display'){
     if(elapsed===delta)preloadNext();
     progress(Math.min(elapsed/DISPLAY_MS,1));
     if(elapsed>=DISPLAY_MS){elapsed=0;phase='fade';setFading(true)}
    }else if(elapsed>=FADE_MS){
     position=(position+1)%order.length;elapsed=0;phase='display';show();progress(0);setFading(false);
    }
   }
   frame=requestAnimationFrame(tick);
  };
  const visibility=()=>{last=0};
  paused.current=false;setPaused(false);reset();frame=requestAnimationFrame(tick);reduced.addEventListener('change',reset);document.addEventListener('visibilitychange',visibility);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();reduced.removeEventListener('change',reset);document.removeEventListener('visibilitychange',visibility);showcase?.style.removeProperty('--service-progress')};
 },[service,sequenceKey,resetKey,onSlideChange]);
 return <figure ref={figure} className="service-visual" data-service={index} data-mode={sequence.length>1?'loop':'single'}>
  <img className={fading?'is-fading':''} src={`${BASE}/images/services/${images[index]}.webp`} width={1200} height={800} alt={`${t(services[index][0],services[index][1])} — ${t('Service illustration','ภาพประกอบบริการ','服务示意图')}`} loading="lazy"/>
  <figcaption><span>{String(index+1).padStart(2,'0')} / {t(services[index][0],services[index][1])}</span></figcaption>
  <button type="button" className="service-pause" aria-pressed={isPaused} aria-label={isPaused?t('Play slideshow','เล่นภาพอัตโนมัติ','播放幻灯片'):t('Pause slideshow','หยุดภาพอัตโนมัติ','暂停幻灯片')} title={isPaused?t('Play slideshow','เล่นภาพอัตโนมัติ','播放幻灯片'):t('Pause slideshow','หยุดภาพอัตโนมัติ','暂停幻灯片')} onClick={()=>{paused.current=!paused.current;setPaused(paused.current)}}><span aria-hidden="true">{isPaused?'▷':'Ⅱ'}</span></button>
 </figure>;
}
