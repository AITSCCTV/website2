'use client';
import {useEffect,useRef} from 'react';
import {BASE} from '@/lib/landing';
import {translate,type Language} from '@/lib/i18n';

export default function CameraEntrance({language}:{language:Language}){
 const image=useRef<HTMLImageElement>(null),t=translate(language);
 useEffect(()=>{
  const root=document.documentElement,shell=document.getElementById('site-shell');
  if(!root.dataset.entrance)return;
  let cancelled=false,timer=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const done=()=>{cancelled=true;clearTimeout(timer);delete root.dataset.entrance;if(shell)shell.inert=false;if(document.activeElement?.closest('.camera-entrance')){const main=document.getElementById('main');main?.setAttribute('tabindex','-1');main?.focus({preventScroll:true})}};
  if(shell)shell.inert=true;
  const key=(event:KeyboardEvent)=>{if(event.key==='Escape')done()};
  const preference=()=>{if(reduced.matches)done()};
  const visibility=()=>{if(document.hidden)done()};
  const resize=()=>done();
  window.addEventListener('resize',resize);document.addEventListener('keydown',key);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',preference);
  const start=async()=>{try{await image.current?.decode();if(cancelled||!root.dataset.entrance)return;const radius=(document.querySelector<HTMLElement>('.entrance-camera')?.offsetWidth||500)*.205;root.style.setProperty('--lens-radius',`${radius}px`);root.style.setProperty('--travel-end',String(Math.hypot(innerWidth,innerHeight)/(2*radius)*1.04));root.dataset.entrance='playing';timer=window.setTimeout(done,4650)}catch{done()}};
  void start();
  return()=>{done();window.removeEventListener('resize',resize);document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',preference)};
 },[]);
 return <div className="camera-entrance" role="region" aria-label={t('Camera introduction','ภาพเปิดตัวกล้อง','摄像机开场动画')}><div className="entrance-visual" aria-hidden="true"><div className="entrance-camera"><div className="entrance-body"><img ref={image} src={`${BASE}/images/camera-entrance.webp`} alt="" width={1680} height={944} loading="lazy" fetchPriority="high"/></div><div className="entrance-ring"><img src={`${BASE}/images/camera-entrance.webp`} alt="" width={1680} height={944} loading="lazy"/></div><div className="entrance-glow"/></div></div><div className="entrance-glare" aria-hidden="true"/></div>;
}
