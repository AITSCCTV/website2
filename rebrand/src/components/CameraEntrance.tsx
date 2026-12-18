'use client';
import {useEffect,useRef} from 'react';
import {BASE} from '@/lib/landing';
import {translate,type Language} from '@/lib/i18n';

export default function CameraEntrance({language}:{language:Language}){
 const image=useRef<HTMLImageElement>(null),finish=useRef<()=>void>(()=>{}),t=translate(language);
 useEffect(()=>{
  const root=document.documentElement,shell=document.getElementById('site-shell');
  if(!root.dataset.entrance)return;
  let cancelled=false,timer=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const done=()=>{cancelled=true;clearTimeout(timer);delete root.dataset.entrance;if(shell)shell.inert=false;if(document.activeElement?.closest('.camera-entrance')){const main=document.getElementById('main');main?.setAttribute('tabindex','-1');main?.focus({preventScroll:true})}};
  finish.current=done;
  if(shell)shell.inert=true;
  const key=(event:KeyboardEvent)=>{if(event.key==='Escape')done()};
  const preference=()=>{if(reduced.matches)done()};
  const visibility=()=>{if(document.hidden)done()};
  document.addEventListener('keydown',key);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',preference);
  const start=async()=>{try{await image.current?.decode();if(cancelled||!root.dataset.entrance)return;root.dataset.entrance='playing';timer=window.setTimeout(done,2050)}catch{done()}};
  void start();
  return()=>{done();document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',preference)};
 },[]);
 return <div className="camera-entrance" role="region" aria-label={t('Camera introduction','ภาพเปิดตัวกล้อง','摄像机开场动画')}><div className="entrance-visual" aria-hidden="true"><div className="entrance-camera"><div className="entrance-body"><img ref={image} src={`${BASE}/images/camera-entrance.png`} alt="" width={1680} height={944} fetchPriority="high"/></div><div className="entrance-ring"><img src={`${BASE}/images/camera-entrance.png`} alt="" width={1680} height={944}/></div><div className="entrance-glow"/></div></div><button type="button" className="entrance-skip" onClick={()=>finish.current()}>{t('Skip intro','ข้ามภาพเปิดตัว','跳过动画')} <span aria-hidden="true">↗</span></button></div>;
}
