import {homeStructuredData} from '@/lib/site-routes';
import LandingPage from '@/components/LandingPage';
import {metadataFor} from '@/lib/site-routes';
import {c} from '@/content/site';
export const metadata=metadataFor({path:'',kind:'home',title:c('AITSCCTV','AITSCCTV','视频监控、智能家居与安防系统'),description:c('Integrated technology and installation.','เทคโนโลยีและงานติดตั้งครบวงจร','AITSCCTV提供视频监控、智能家居、门禁、光纤与局域网、互联网、电话、太阳能及监控租赁服务，拥有逾20年行业经验。')},'zh');
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(homeStructuredData('zh'))}}/><LandingPage language="zh"/></>}
