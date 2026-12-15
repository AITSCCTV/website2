import LandingPage from '@/components/LandingPage';
import {titles,descriptions} from '@/lib/landing';
export const metadata={title:titles.th,description:descriptions.th,alternates:{canonical:'https://aitscctv.github.io/website2/',languages:{th:'https://aitscctv.github.io/website2/',en:'https://aitscctv.github.io/website2/en/'}},openGraph:{title:titles.th,description:descriptions.th,locale:'th_TH',type:'website',url:'https://aitscctv.github.io/website2/',images:[{url:'https://aitscctv.github.io/website2/images/hero-review.webp',width:1706,height:960}]}};
export default function Page(){return <LandingPage language="th"/>}
