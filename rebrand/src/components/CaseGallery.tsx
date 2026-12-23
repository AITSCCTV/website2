'use client';
import {projectCaptions} from '@/content/project-captions';
import ResponsiveImage from './ResponsiveImage';
import {useState} from 'react';
import type {Language} from '@/lib/i18n';
export default function CaseGallery({id,title,language}:{id:string;title:string;language:Language}){
 const [photo,setPhoto]=useState(1),label=language==='th'?'ภาพที่':language==='zh'?'照片':'Photo';
 return <figure className="case-gallery"><ResponsiveImage src={`/website2/images/projects/${id}-${photo}.webp`} width={800} height={600} alt={projectCaptions[`${id}-${photo}`]?.[language]||`${title} — ${label} ${photo}`} loading="lazy"/><figcaption><span>{projectCaptions[`${id}-${photo}`]?.[language]||title}</span><div role="group" aria-label={language==='th'?'เลือกภาพโครงการ':language==='zh'?'选择项目照片':'Select project photo'}>{[1,2].map(i=><button key={i} onClick={()=>setPhoto(i)} aria-label={`${label} ${i}`} aria-pressed={photo===i}>0{i}</button>)}</div></figcaption></figure>
}
