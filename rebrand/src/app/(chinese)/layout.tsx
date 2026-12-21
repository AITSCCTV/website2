import type {Metadata} from 'next';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/noto-sans-thai/thai-400.css';
import '@fontsource/noto-sans-thai/thai-500.css';
import '@fontsource/noto-sans-thai/thai-600.css';
import '../landing.css';
import '../experience.css';
import '../revision.css';
import '../entrance.css';
import '../mobile.css';
import '../corporate.css';
import {entranceBoot} from '@/lib/entrance';
export const metadata:Metadata={metadataBase:new URL('https://aitscctv.github.io/website2/'),robots:{index:false,follow:true},icons:{icon:'/website2/images/aits-logo-review.webp'},twitter:{card:'summary_large_image'},other:{'page-type':'service','site-kind':'other','theme-color':'#0D0F14'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="zh-Hans" data-type="service" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:entranceBoot}}/></head><body>{children}</body></html>}
