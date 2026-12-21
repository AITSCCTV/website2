import type {Metadata} from 'next';
import {labels,c,serviceData,industries,link,type Copy} from '@/content/site';
import {articles} from '@/content/articles';
import {blogPosts} from '@/content/blog';
import projects from '@/locales/projects.json';
import type {Language} from './i18n';
export type SiteRoute={path:string;title:Copy;description:Copy;kind:string;id?:string};
const simple=(path:string,key:keyof typeof labels,description:Copy):SiteRoute=>({path,title:labels[key],description,kind:path});
export const routes:SiteRoute[]=[
 simple('services','services',c('Integrated engineering, installation and support for CCTV, networks, smart homes and security.','บริการออกแบบ ติดตั้ง และดูแลกล้อง เครือข่าย สมาร์ทโฮม และระบบความปลอดภัยครบวงจร','监控、网络、智能家居与安防的一体化规划、安装及支持。')),
 ...serviceData.map(s=>({path:'services/'+s.id,title:s.title,description:s.intro,kind:'service',id:s.id})),
 simple('solutions','solutions',c('Systems planned around your building, daily operations and people.','วางระบบให้เหมาะกับอาคาร การใช้งาน และผู้คนในพื้นที่','围绕建筑、日常运营与使用者规划系统。')),
 ...industries.map(s=>({path:'solutions/'+s.id,title:s.title,description:s.intro,kind:'industry',id:s.id})),
 simple('projects','projects',c('Explore published AITS installations with real site photography and documented scope.','ชมผลงานติดตั้งของ AITS พร้อมภาพหน้างานจริงและขอบเขตที่เผยแพร่','查看AITS已发布安装案例、真实现场照片与项目内容。')),
 ...projects.map(p=>({path:'projects/'+p.id,title:c(p.en.title,p.th.title,p.zh.title),description:c(p.en.summary,p.th.summary,p.zh.summary),kind:'project',id:p.id})),
 simple('about','about',c('More than 20 years of integrated technology and installation experience. Let AITS Set the Standard.','ประสบการณ์กว่า 20 ปี ด้านเทคโนโลยีและงานติดตั้งแบบบูรณาการ Let AITS Set the Standard.','逾20年的集成技术与安装经验。让AITS为您树立品质标准。')),
 simple('standards','standards',c('Accountability from consultation and design through installation, inspection and after-sales support.','รับผิดชอบตั้งแต่ให้คำปรึกษา ออกแบบ ติดตั้ง ตรวจคุณภาพ จนถึงดูแลหลังส่งมอบ','从咨询、设计到安装、检查及售后支持，全程落实责任。')),
 simple('blog','blog',c('Updates and practical advice from AITSCCTV.','ข่าวสารและคำแนะนำจาก AITSCCTV','AITSCCTV动态与实用建议。')),
 ...blogPosts.map(a=>({path:'blog/'+a.id,title:a.title,description:a.intro,kind:'blog-post',id:a.id})),
 simple('resources','resources',c('Practical planning guides, installation videos and support information.','คู่มือวางแผนระบบ วิดีโองานติดตั้ง และข้อมูลการดูแล','实用规划指南、安装视频与支持信息。')),
 simple('resources/articles','articles',c('Understand the installation decisions that shape your CCTV, network and connected systems.','เข้าใจการตัดสินใจที่สำคัญต่อกล้อง เครือข่าย และระบบที่เชื่อมต่อ','了解影响监控、网络及互联系统的安装决策。')),
 ...articles.map(a=>({path:'resources/articles/'+a.id,title:a.title,description:a.intro,kind:'article',id:a.id})),
 simple('resources/videos','videos',c('See how AITS checks installed systems before handover.','ชมแนวทางตรวจระบบที่ติดตั้งก่อนส่งมอบของ AITS','了解AITS交付前的系统检查。')),
 simple('resources/faq','faq',c('Answers about planning, installation, quotation and after-sales care.','คำตอบเรื่องการวางแผน ติดตั้ง เสนอราคา และดูแลหลังการขาย','关于规划、安装、报价与售后服务的解答。')),
 simple('resources/warranty','warranty',c('Understand the published warranty foundation and discuss maintenance for your system.','ทำความเข้าใจการรับประกันเบื้องต้น และปรึกษาการดูแลระบบของคุณ','了解保修基本信息，并咨询适合您系统的维护安排。')),
 simple('contact','contact',c('Reach the AITS team in Bangkok by telephone, email or LINE.','ติดต่อทีม AITS กรุงเทพฯ ทางโทรศัพท์ อีเมล หรือ LINE','通过电话、电子邮件或LINE联系曼谷AITS团队。')),
 simple('quote','quote',c('Describe your project and prepare an email draft, or continue through the existing Google Form or LINE.','แจ้งโจทย์โครงการและเตรียมร่างอีเมล หรือใช้ Google Form เดิมหรือ LINE','说明项目需求并准备邮件草稿，或通过现有Google表单或LINE继续咨询。')),
 simple('careers','careers',c('Ask AITS about opportunities in technology, installation and customer support.','สอบถามโอกาสร่วมงานด้านเทคโนโลยี งานติดตั้ง และบริการลูกค้ากับ AITS','向AITS咨询技术、安装及客户支持方面的工作机会。')),
 ...(['privacy','terms','cookies'] as const).map(id=>simple('legal/'+id,id,c('Review-site information. Final company policies require approval.','ข้อมูลสำหรับเว็บไซต์ตรวจแบบ นโยบายบริษัทฉบับสมบูรณ์ต้องได้รับอนุมัติ','审核网站说明。公司最终政策须经批准。')))
];
export const findRoute=(path:string)=>routes.find(r=>r.path===path);
export const absolute=(language:Language,path='')=>'https://aitscctv.github.io'+link(language,path);
export function metadataFor(route:SiteRoute,language:Language):Metadata{
 const title=`${route.title[language]} | AITSCCTV`,description=(route.path.startsWith('legal/')?route.title[language]+'. ':'')+route.description[language],url=absolute(language,route.path);
 return {title,description,robots:{index:false,follow:true},alternates:{canonical:url,languages:{th:absolute('th',route.path),en:absolute('en',route.path),'zh-Hans':absolute('zh',route.path),'x-default':absolute('th',route.path)}},openGraph:{title,description,url,type:['article','blog-post'].includes(route.kind)?'article':'website',locale:{th:'th_TH',en:'en_US',zh:'zh_CN'}[language],images:[{url:'https://aitscctv.github.io/website2/images/installation-hero-1280.webp',width:1280,height:720}]}};
}
export function structuredData(route:SiteRoute,language:Language){
 const organization={'@type':'Organization','@id':'https://aitscctv.github.io/website2/#organization',name:'A.I.T.S. Company Limited',url:absolute(language),logo:'https://aitscctv.github.io/website2/images/aits-logo-review.webp',telephone:'+66-2-878-2951',email:'info@aitscctv.com',address:{'@type':'PostalAddress',streetAddress:'570 Charoen Nakhon Road, Bukkhalo, Thon Buri',addressLocality:'Bangkok',postalCode:'10600',addressCountry:'TH'}},pieces=route.path.split('/').filter(Boolean);
 const crumbs=[{name:labels.home[language],item:absolute(language)},...pieces.map((_,i)=>{const path=pieces.slice(0,i+1).join('/');return {name:findRoute(path)?.title[language]||labels.resources[language],item:absolute(language,path)}})];
 if(pieces[0]==='legal')crumbs.splice(1,1);
 const graph:object[]=[organization,{'@type':'BreadcrumbList',itemListElement:crumbs.map((x,i)=>({'@type':'ListItem',position:i+1,...x}))}];
 if(route.kind==='service')graph.push({'@type':'Service',name:route.title[language],description:route.description[language],url:absolute(language,route.path),provider:{'@id':organization['@id']},areaServed:{'@type':'Country',name:'Thailand'}});
 if(['article','blog-post'].includes(route.kind))graph.push({'@type':'Article',headline:route.title[language],description:route.description[language],inLanguage:language==='zh'?'zh-Hans':language,mainEntityOfPage:absolute(language,route.path),author:{'@id':organization['@id']},publisher:{'@id':organization['@id']}});
 return {'@context':'https://schema.org','@graph':graph};
}

export const homeStructuredData=(language:Language)=>structuredData({path:'',kind:'home',title:labels.home,description:labels.home},language);
