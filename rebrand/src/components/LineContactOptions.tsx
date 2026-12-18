'use client';
import {useEffect,useRef,useState} from 'react';
import {BASE,LINE} from '@/lib/landing';
import {translate,type Language} from '@/lib/i18n';

export default function LineContactOptions({language}:{language:Language}){
 const t=translate(language),[open,setOpen]=useState(false),dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLElement|null>(null);
 useEffect(()=>{
  const click=(event:MouseEvent)=>{
   const link=(event.target as Element)?.closest<HTMLAnchorElement>('a');
   if(!link||link.href!==LINE||link.hasAttribute('data-line-direct')||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0||matchMedia('(max-width:900px)').matches)return;
   event.preventDefault();trigger.current=link;setOpen(true);
  };
  document.addEventListener('click',click);return()=>document.removeEventListener('click',click);
 },[]);
 useEffect(()=>{if(open)dialog.current?.showModal();else if(dialog.current?.open){dialog.current.close();trigger.current?.focus()}},[open]);
 return <>
  <a href={LINE} className="floating-line" aria-label={t('Add AITSCCTV on LINE','เพิ่มเพื่อน AITSCCTV บน LINE','添加AITSCCTV的LINE官方账号')}><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M27 14c0-6-5-10-12-10S3 8 3 14c0 5 4 9 10 10l-1 4c0 1 1 1 2 0 8-4 13-8 13-14Z"/><text x="7" y="17" fill="#06C755" fontSize="7" fontWeight="700">LINE</text></svg><span>{t('Add LINE','แอดไลน์','加LINE咨询')}</span></a>
  <dialog ref={dialog} className="line-dialog" aria-labelledby="line-title" onCancel={()=>setOpen(false)} onClick={event=>{if(event.target===event.currentTarget)setOpen(false)}}><div className="line-dialog-content"><button type="button" className="dialog-close" onClick={()=>setOpen(false)} aria-label={t('Close','ปิด','关闭')}>×</button><h2 id="line-title">{t('Chat with AITSCCTV','คุยกับ AITSCCTV','联系AITSCCTV')}</h2><p>{t('Scan this QR code with LINE to add our official account.','สแกน QR ด้วย LINE เพื่อเพิ่มบัญชีทางการของเรา','使用LINE扫描二维码，添加我们的官方账号。')}</p><img src={`${BASE}/images/aits-line-qr.svg`} alt={t('QR code for LINE @aitscctv','QR สำหรับ LINE @aitscctv','LINE官方账号@aitscctv的二维码')} width={256} height={256}/><strong>@aitscctv</strong><a href={LINE} data-line-direct className="button line-direct">{t('Open LINE','เปิด LINE','打开LINE')} ↗</a></div></dialog>
 </>;
}
