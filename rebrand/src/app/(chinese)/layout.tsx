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
import {entranceBoot} from '@/lib/entrance';
export const metadata:Metadata={metadataBase:new URL('https://aitscctv.github.io/website2/'),robots:{index:false,follow:true},icons:{icon:'/website2/images/aits-logo-review.webp'},twitter:{card:'summary_large_image'},other:{'page-type':'service','site-kind':'other','theme-color':'#0D0F14'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="zh-Hans" data-type="service" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:entranceBoot}}/><link rel="preload" as="image" href="/website2/images/installation-hero-mobile.webp" media="(max-width:640px)" fetchPriority="high"/><link rel="preload" as="image" href="/website2/images/installation-hero-2k.webp" imageSrcSet="/website2/images/installation-hero-1280.webp 1280w, /website2/images/installation-hero-2k.webp 2560w" imageSizes="100vw" media="(min-width:641px)" fetchPriority="high"/></head><body>{children}</body></html>}
