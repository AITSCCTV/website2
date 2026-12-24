'use client';
import {useState, useEffect, useRef, type FormEvent} from 'react';
import {serviceIndex as serviceData} from '@/content/catalog';
import {companyCopy} from '@/content/company-copy';
import {segments, FORM, LINE} from '@/lib/landing';
import {translate,type Language} from '@/lib/i18n';

export default function EnquiryForm({language, request,serviceSelection=false}:{language:Language;request:string;serviceSelection?:boolean}) {
 const [result,setResult]=useState<{url:string;mailto:string}|null>(null);
 const [error,setError]=useState('');
 const [busy,setBusy]=useState(false);
 const resultRef=useRef<HTMLDivElement>(null);
 const t=translate(language);
 useEffect(()=>()=>{if(result)URL.revokeObjectURL(result.url)},[result]);
 async function prepare(event:FormEvent<HTMLFormElement>){
  event.preventDefault(); setError(''); setBusy(true); setResult(null);
  try {
   const data=new FormData(event.currentTarget);
   const file=data.get('attachment') as File;
   if(file?.size>10*1024*1024)throw new Error(t('Choose a file smaller than 10 MB.','กรุณาเลือกไฟล์ขนาดไม่เกิน 10 MB'));
   if(file?.size&&!['image/jpeg','image/png','image/webp','application/pdf'].includes(file.type))throw new Error(t('Use a PDF, JPG, PNG or WebP file.','รองรับไฟล์ PDF, JPG, PNG หรือ WebP'));
   const body=['AITSCCTV — '+t('Quotation request','ขอใบเสนอราคา','报价咨询'),`${t('Name','ชื่อ','姓名')}: ${data.get('name')}`,`${t('Phone / LINE ID','เบอร์โทร / LINE ID','电话 / LINE账号')}: ${data.get('contact')}`,`${t('Property type','ประเภทพื้นที่','物业类型')}: ${data.get('property')}`,...(serviceSelection?[`${t('Services','บริการ','服务')}: ${data.getAll('services').join(', ')||'—'}`]:[]),`${t('Project notes','รายละเอียดโครงการ','需求说明')}: ${data.get('notes')||'—'}`].join('\r\n');
   const encode=(value:string)=>btoa(Array.from(new TextEncoder().encode(value),b=>String.fromCharCode(b)).join(''));
   const boundary='aits-enquiry-'+crypto.randomUUID();
   let eml=`X-Unsent: 1\r\nTo: info@aitscctv.com\r\nSubject: AITSCCTV quotation / site assessment\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary="${boundary}"\r\n\r\n--${boundary}\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n${encode(body)}\r\n`;
   if(file?.size){
    const bytes=new Uint8Array(await file.arrayBuffer());let binary='';
    for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
    const filename='floor-plan.'+(file.type==='application/pdf'?'pdf':file.type.split('/')[1]);
    eml+=`--${boundary}\r\nContent-Type: ${file.type}\r\nContent-Disposition: attachment; filename="${filename}"\r\nContent-Transfer-Encoding: base64\r\n\r\n${btoa(binary).match(/.{1,76}/g)?.join('\r\n')}\r\n`;
   }
   eml+=`--${boundary}--\r\n`;
   setResult({url:URL.createObjectURL(new Blob([eml],{type:'message/rfc822'})),mailto:'mailto:info@aitscctv.com?subject=AITSCCTV%20enquiry&body='+encodeURIComponent(body)});
   requestAnimationFrame(()=>resultRef.current?.focus());
  } catch(e){setError(e instanceof Error?e.message:t('Could not prepare the draft. Please use LINE or the existing form.','เตรียมร่างไม่สำเร็จ กรุณาติดต่อผ่าน LINE หรือฟอร์มเดิม'));}
  finally{setBusy(false)}
 }
 return <form onInvalid={event=>{const field=event.target as HTMLInputElement;if(field.validity.valueMissing)field.setCustomValidity(t('Please complete this required field.','กรุณากรอกข้อมูลที่จำเป็น','请填写此必填项。'));else if(field.validity.tooShort)field.setCustomValidity(t('Enter at least three characters.','กรุณากรอกอย่างน้อย 3 ตัวอักษร','请至少输入3个字符。'))}} onInput={event=>(event.target as HTMLInputElement).setCustomValidity?.('')} onSubmit={prepare} className="enquiry-form" onChange={()=>{if(result)setResult(null)}}>
  <p className="form-intro">{t('Tell us about your space.','บอกเราเกี่ยวกับพื้นที่ของคุณ')}</p>
  <p className="small">{t('* Required. Prepare a draft, then review and send in your email app.','* จำเป็นต้องกรอก เตรียมร่าง แล้วตรวจสอบและส่งจากแอปอีเมลของคุณ')}</p>
  <div className="form-grid">
   <input type="hidden" name="request" value={request}/>
   <label>{t('Name *','ชื่อ-นามสกุล *','姓名 *')}<input name="name" autoComplete="name" required maxLength={120}/></label>
   <label>{t('Phone / LINE ID *','เบอร์โทร / LINE ID *','电话 / LINE账号 *')}<input name="contact" required minLength={3} maxLength={150} autoComplete="off"/></label>
   <label className="wide">{t('Property type *','ประเภทพื้นที่ *','物业类型 *')}<select name="property" required defaultValue=""><option value="">{t('Please select','กรุณาเลือก')}</option>{segments.map(s=><option key={s[0]} value={t(s[0],s[1])}>{t(s[0],s[1])}</option>)}</select></label>
   {serviceSelection&&<fieldset className="wide service-choices"><legend>{t('Services of interest (optional)','บริการที่สนใจ (ถ้ามี)','意向服务（选填）')}</legend>{serviceData.map(s=><label key={s.id}><input type="checkbox" name="services" value={s.title[language]}/><span>{s.title[language]}</span></label>)}</fieldset>}
   <label className="wide">{t('Floor plan or site photo (optional)','แปลนหรือรูปหน้างาน (ถ้ามี)')}<input type="file" name="attachment" accept=".pdf,.jpg,.jpeg,.png,.webp" aria-describedby="file-help"/><span id="file-help" className="small">{t('PDF / JPG / PNG / WebP · 10 MB max. Attached to the draft, not uploaded.','PDF / JPG / PNG / WebP · ไม่เกิน 10 MB แนบในร่างอีเมล ยังไม่อัปโหลด')}</span></label>
   <label className="wide">{t('Requirements / location (optional)','ความต้องการ / สถานที่ (ถ้ามี)','需求 / 项目地点（选填）')}<textarea name="notes" rows={4} maxLength={2000}/></label>
  </div>
  <p className="small">{companyCopy['PRIV-01'][language]}</p>
  {error&&<p role="alert" className="form-error">{error}</p>}
  <button className="button primary" disabled={busy} type="submit">{busy?t('Preparing…','กำลังเตรียม…'):t('Prepare email draft','เตรียมร่างอีเมล')} <span aria-hidden="true">↗</span></button>
  {result&&<div className="draft-result" tabIndex={-1} ref={resultRef} role="status"><h3>{t('Draft ready. Your enquiry has not been sent.','ร่างพร้อมแล้ว ยังไม่ได้ส่งคำขอ')}</h3><p>{companyCopy['FORM-01'][language]}</p><a className="text-link" href={result.url} download="AITSCCTV-enquiry.eml">{t('Download email draft (.eml)','ดาวน์โหลดร่างอีเมล (.eml)')} ↗</a><a className="text-link" href={result.mailto}>{t('Open email app (attach files manually)','เปิดแอปอีเมล (แนบไฟล์ด้วยตนเอง)')} ↗</a></div>}
  <details className="copy-detail email-help"><summary>{t('Email and attachment help','วิธีส่งอีเมลและไฟล์แนบ','邮件与附件说明')} +</summary><p className="small">{companyCopy['FORM-02'][language]}</p></details><div className="form-alternatives"><a href={FORM} target="_blank" rel="noopener noreferrer">{t('Use existing Google Form','ใช้ Google Form เดิม')} ↗</a><a href={LINE}>{t('Send details on LINE','ส่งรายละเอียดผ่าน LINE')} ↗</a></div><p className="small">{t('Google Form may require sign-in.','Google Form อาจต้องลงชื่อเข้าใช้')}</p>
  <details className="copy-detail project-terms"><summary>{t('Project terms','เงื่อนไขโครงการ','项目条款')} +</summary><p className="small">{companyCopy['TERMS-01'][language]}</p></details>
 </form>
}
