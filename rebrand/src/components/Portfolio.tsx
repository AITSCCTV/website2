'use client';
import {projectCaptions} from '@/content/project-captions';
import ResponsiveImage from './ResponsiveImage';
import {useState} from 'react';
import projects from '@/locales/projects.json';
import {labels,link,pick} from '@/content/shared';
import {industryIndex as industries,projectServiceOptions,projectServices} from '@/content/catalog';
import type {Language} from '@/lib/i18n';
export default function Portfolio({language}:{language:Language}){
 const [industry,setIndustry]=useState('all'),[service,setService]=useState('all'),t=(v:typeof labels.home)=>pick(v,language);
 const items=projects.filter(p=>(industry==='all'||p.segment===Number(industry))&&(service==='all'||projectServices[p.id]?.includes(service)));
 return <><div className="portfolio-filters"><label>{t(labels.industry)}<select value={industry} onChange={e=>setIndustry(e.target.value)}><option value="all">{t(labels.all)}</option>{industries.map((s,i)=><option value={i} key={s.id}>{t(s.title)}</option>)}</select></label><label>{t(labels.service)}<select value={service} onChange={e=>setService(e.target.value)}><option value="all">{t(labels.all)}</option>{projectServiceOptions.map(s=><option value={s.id} key={s.id}>{t(s.title)}</option>)}</select></label></div><p className="result-count" aria-live="polite">{language==='th'?`พบ ${items.length} โครงการ`:language==='zh'?`${items.length} 个项目`:`${items.length} projects`}</p>{items.length===0&&<p>{language==='th'?'ยังไม่มีกรณีศึกษาที่เผยแพร่ตรงกับตัวเลือกนี้ ปรึกษาทีมงานเกี่ยวกับพื้นที่ของคุณได้':language==='zh'?'暂无符合筛选条件的已发布案例。欢迎就您的项目向团队咨询。':'No published case studies match these filters. Contact the team to discuss your site.'}</p>}<div className="portfolio-grid">{items.map(p=><article key={p.id}><a href={link(language,'projects/'+p.id)}><ResponsiveImage src={`/website2/images/projects/${p.id}-1.webp`} width={800} height={600} alt={projectCaptions[p.id+'-1'][language]} loading="lazy"/><h3>{p[language].title}</h3></a><p className="small">{p[language].facts}</p><p>{p[language].summary}</p><a className="text-link" href={link(language,'projects/'+p.id)}>{t(labels.details)} ↗</a></article>)}</div></>
}
