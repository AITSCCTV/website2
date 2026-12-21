'use client';
import {useEffect} from 'react';
import CameraEntrance from './CameraEntrance';
import LandingExperience from './LandingExperience';
import LineContactOptions from './LineContactOptions';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import type {Language} from '@/lib/i18n';
import {labels,link} from '@/content/shared';
import {LINE} from '@/lib/landing';
export default function CorporateShell({language,path,children}:{language:Language;path:string;children:React.ReactNode}){
 useEffect(()=>{const reveal=(event:FocusEvent)=>{const target=event.target;if(!(target instanceof HTMLElement)||!target.matches(':focus-visible')||target.closest('header,dialog,.mobile-bar'))return;const r=target.getBoundingClientRect();if(r.top<96||r.bottom>innerHeight-(innerWidth<=900?80:20))target.scrollIntoView({block:'center',behavior:'instant'})};document.addEventListener('focusin',reveal);return()=>document.removeEventListener('focusin',reveal)},[]);
 return <><CameraEntrance language={language}/><div id="site-shell"><LandingExperience/><LineContactOptions language={language}/><a className="skip-link" href="#main">{language==='th'?'ข้ามไปยังเนื้อหา':language==='zh'?'跳至正文':'Skip to content'}</a><SiteHeader language={language} path={path}/>{children}<SiteFooter language={language}/><aside className="mobile-bar" aria-label={language==='th'?'ติดต่อด่วน':language==='zh'?'快捷联系':'Quick contact'}><a href={LINE}>{labels.line[language]}</a><a href={link(language,'quote')}>{labels.quote[language]}</a></aside></div></>
}
