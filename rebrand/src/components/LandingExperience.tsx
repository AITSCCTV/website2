'use client';
import {useEffect,useRef} from 'react';

/** Scroll progress uses the real document height, including expanded content. */
export default function LandingExperience(){
 const dim=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  let scrollFrame=0,pointerFrame=0,x=0,y=0;
  const update=()=>{
   scrollFrame=0;
   const distance=root.scrollHeight-innerHeight;
   root.style.setProperty('--reading-progress',String(distance>0?Math.min(1,Math.max(0,scrollY/distance)):0));
   root.classList.toggle('has-scrolled',scrollY>24);
   root.style.setProperty('--hero-travel',reduced.matches?'0px':`${Math.min(scrollY*.18,170)}px`);
  };
  const schedule=()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(update)};
  const hide=()=>{if(dim.current)dim.current.style.opacity='0'};
  const draw=()=>{pointerFrame=0;if(dim.current){dim.current.style.transform=`translate3d(${x-130}px,${y-100}px,0)`;dim.current.style.opacity='1'}};
  const move=(e:PointerEvent)=>{
   if(!fine.matches||reduced.matches||e.pointerType==='touch'||(e.target instanceof Element&&e.target.closest('input,textarea,select,dialog'))){hide();return}
   x=e.clientX;y=e.clientY;if(!pointerFrame)pointerFrame=requestAnimationFrame(draw);
  };
  const observer=new ResizeObserver(schedule);observer.observe(document.body);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
  addEventListener('pointermove',move,{passive:true});addEventListener('blur',hide);document.addEventListener('pointerleave',hide);
  reduced.addEventListener('change',schedule);reduced.addEventListener('change',hide);fine.addEventListener('change',hide);update();
  return()=>{cancelAnimationFrame(scrollFrame);cancelAnimationFrame(pointerFrame);observer.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',schedule);removeEventListener('pointermove',move);removeEventListener('blur',hide);document.removeEventListener('pointerleave',hide);reduced.removeEventListener('change',schedule);reduced.removeEventListener('change',hide);fine.removeEventListener('change',hide);root.classList.remove('has-scrolled');root.style.removeProperty('--reading-progress');root.style.removeProperty('--hero-travel')};
 },[]);
 return <div className="cursor-dim" ref={dim} aria-hidden="true"/>;
}
