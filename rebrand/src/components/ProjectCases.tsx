'use client';
import {projectCaptions} from '@/content/project-captions';
import ResponsiveImage from './ResponsiveImage';
import {useState} from 'react';
import projects from '@/locales/projects.json';
import {link} from '@/content/shared';
import {BASE,segments} from '@/lib/landing';
import {translate,type Language} from '@/lib/i18n';

type Project=typeof projects[number];
function Case({project,language}:{project:Project;language:Language}){
 const [photo,setPhoto]=useState(0),t=translate(language),copy=project[language];
 return <article className="case-card"><a href={link(language,'projects/'+project.id)} className="case-image-link"><ResponsiveImage src={`${BASE}/images/projects/${project.id}-${photo+1}.webp`} alt={projectCaptions[`${project.id}-${photo+1}`][language]} width={800} height={600} loading="lazy"/></a><div className="case-photo-options" role="group" aria-label={t('Project photos','ภาพโครงการ','项目照片')}>{project.photos.map((_,i)=><button type="button" key={i} aria-pressed={photo===i} onClick={()=>setPhoto(i)} aria-label={`${t('Photo','ภาพที่','照片')} ${i+1}`}>{String(i+1).padStart(2,'0')}</button>)}</div><h3>{copy.title}</h3><p className="case-facts">{copy.facts}</p><p>{copy.summary}</p><a className="text-link" href={link(language,'projects/'+project.id)}>{t('View project','ดูรายละเอียดโครงการ','查看项目')} ↗</a></article>;
}
export default function ProjectCases({segment,language}:{segment:number;language:Language}){
 const t=translate(language),items=projects.filter(p=>p.segment===segment);
 return <div id="segment-projects" className="segment-projects"><div className="heading-row"><div><p className="eyebrow">{t('REAL PROJECTS','ผลงานจริง','真实项目')}</p><h3>{t(segments[segment][0],segments[segment][1])}</h3></div><p>{t('Published installations, with real site photos.','งานติดตั้งที่เผยแพร่แล้ว พร้อมภาพหน้างานจริง','已发布的安装案例，配有真实现场照片。')}</p></div><div className="case-grid">{items.map(project=><Case key={project.id} project={project} language={language}/>)}</div></div>;
}
