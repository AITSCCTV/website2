'use client';
import {useState, useEffect, useRef, type FormEvent} from 'react';
import {services, segments, FORM, LINE} from '@/lib/landing';

export default function EnquiryForm({en, request}:{en:boolean;request:string}) {
 const [result,setResult]=useState<{url:string;mailto:string}|null>(null);
 const [error,setError]=useState('');
 const [busy,setBusy]=useState(false);
 const resultRef=useRef<HTMLDivElement>(null);
 const t=(a:string,b:string)=>en?a:b;
 useEffect(()=>()=>{if(result)URL.revokeObjectURL(result.url)},[result]);
 async function prepare(event:FormEvent<HTMLFormElement>){
  event.preventDefault(); setError(''); setBusy(true); setResult(null);
  try {
   const data=new FormData(event.currentTarget);
   const file=data.get('attachment') as File;
   if(file?.size>10*1024*1024)throw new Error(t('Choose a file smaller than 10 MB.','กรุณาเลือกไฟล์ขนาดไม่เกิน 10 MB'));
   if(file?.size&&!['image/jpeg','image/png','image/webp','application/pdf'].includes(file.type))throw new Error(t('Use a PDF, JPG, PNG or WebP file.','รองรับไฟล์ PDF, JPG, PNG หรือ WebP'));
   const body=['AITSCCTV — '+data.get('request'),...['name','phone','contact','service','property','province','notes'].map(k=>`${k}: ${String(data.get(k)||'—')}`)].join('\r\n');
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
 return <form onSubmit={prepare} className="enquiry-form" onChange={()=>{if(result)setResult(null)}}>
  <p className="form-intro">{t('Start with your space. We’ll help plan the system.','เริ่มจากพื้นที่ของคุณ ให้เราช่วยวางแผนระบบ')}</p>
  <p className="small">{t('* Required. This review form prepares an email draft; it does not send automatically.','* จำเป็นต้องกรอก ฟอร์มสำหรับตรวจแบบนี้จะเตรียมร่างอีเมล โดยยังไม่ส่งอัตโนมัติ')}</p>
  <div className="form-grid">
   <label className="wide">{t('I would like to','ต้องการ')}<select name="request" key={request} defaultValue={request}><option value="quote">{t('Request a Quotation','ขอใบเสนอราคา')}</option><option value="assessment">{t('Book Free Site Assessment','นัดสำรวจหน้างานฟรี')}</option><option value="floorplan">{t('Discuss a floor plan','ปรึกษาจากแปลน')}</option></select></label>
   <label>{t('Name *','ชื่อ-นามสกุล *')}<input name="name" autoComplete="name" required maxLength={120}/></label>
   <label>{t('Phone *','เบอร์โทร *')}<input name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={25} pattern="[+0-9() .\-]{8,25}" title={t('Enter a telephone number using digits, spaces, +, - or parentheses.','กรอกเบอร์โทรด้วยตัวเลข ช่องว่าง + - หรือวงเล็บ')}/></label>
   <label className="wide">{t('Email or LINE ID *','อีเมลหรือ LINE ID *')}<input name="contact" required minLength={3} maxLength={150} autoComplete="off"/></label>
   <label>{t('Service','ประเภทบริการ')}<select name="service"><option value="">{t('Please select','กรุณาเลือก')}</option>{services.map(s=><option key={s[0]} value={s[0]}>{s[en?0:1]}</option>)}</select></label>
   <label>{t('Property type','ประเภทพื้นที่')}<select name="property"><option value="">{t('Please select','กรุณาเลือก')}</option>{segments.slice(1).map(s=><option key={s[0]} value={s[0]}>{s[en?0:1]}</option>)}</select></label>
   <label className="wide">{t('Province','จังหวัด')}<input name="province" autoComplete="address-level1" maxLength={80}/></label>
   <label className="wide">{t('Floor plan or site photo (optional)','แปลนหรือรูปหน้างาน (ถ้ามี)')}<input type="file" name="attachment" accept=".pdf,.jpg,.jpeg,.png,.webp" aria-describedby="file-help"/><span id="file-help" className="small">{t('PDF / JPG / PNG / WebP · Up to 10 MB. Included in the downloaded email draft; no file is uploaded here.','PDF / JPG / PNG / WebP · ไม่เกิน 10 MB ไฟล์จะอยู่ในร่างอีเมลที่ดาวน์โหลด โดยยังไม่อัปโหลดที่นี่')}</span></label>
   <label className="wide">{t('Project notes','รายละเอียดโครงการ')}<textarea name="notes" rows={4} maxLength={2000}/></label>
  </div>
  <p className="small">{t('Your details stay in this page until you choose a contact channel. Opening Google Forms uses Google’s service.','ข้อมูลอยู่ในหน้านี้จนกว่าคุณจะเลือกช่องทางติดต่อ การเปิด Google Forms เป็นการใช้บริการของ Google')}</p>
  {error&&<p role="alert" className="form-error">{error}</p>}
  <button className="button primary" disabled={busy} type="submit">{busy?t('Preparing…','กำลังเตรียม…'):t('Prepare email draft','เตรียมร่างอีเมล')} <span aria-hidden="true">↗</span></button>
  {result&&<div className="draft-result" tabIndex={-1} ref={resultRef} role="status"><h3>{t('Draft ready. Your enquiry has not been sent.','ร่างพร้อมแล้ว ยังไม่ได้ส่งคำขอ')}</h3><p>{t('Download and open the draft in a compatible email app, review it, then send to info@aitscctv.com. The download includes your selected attachment.','ดาวน์โหลดและเปิดร่างในแอปอีเมลที่รองรับ ตรวจสอบแล้วกดส่งถึง info@aitscctv.com ไฟล์ที่เลือกจะอยู่ในร่างด้วย')}</p><a className="text-link" href={result.url} download="AITSCCTV-enquiry.eml">{t('Download email draft (.eml)','ดาวน์โหลดร่างอีเมล (.eml)')} ↗</a><a className="text-link" href={result.mailto}>{t('Open email app (attach files manually)','เปิดแอปอีเมล (แนบไฟล์ด้วยตนเอง)')} ↗</a></div>}
  <div className="form-alternatives"><a href={FORM} target="_blank" rel="noopener noreferrer">{t('Use existing Google Form','ใช้ Google Form เดิม')} ↗</a><a href={LINE}>{t('Send details on LINE','ส่งรายละเอียดผ่าน LINE')} ↗</a></div><p className="small">{t('The existing Google Form may require Google sign-in.','Google Form เดิมอาจต้องลงชื่อเข้าใช้บัญชี Google')}</p>
 </form>
}
