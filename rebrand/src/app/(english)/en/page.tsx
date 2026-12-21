import {homeStructuredData} from '@/lib/site-routes';
import LandingPage from '@/components/LandingPage';
import {titles,descriptions} from '@/lib/landing';
export const metadata={title:titles.en,description:descriptions.en,alternates:{canonical:'https://aitscctv.github.io/website2/en/',languages:{th:'https://aitscctv.github.io/website2/',en:'https://aitscctv.github.io/website2/en/','zh-Hans':'https://aitscctv.github.io/website2/zh/','x-default':'https://aitscctv.github.io/website2/'}},openGraph:{title:titles.en,description:descriptions.en,locale:'en_US',type:'website',url:'https://aitscctv.github.io/website2/en/',images:[{url:'https://aitscctv.github.io/website2/images/hero-review.webp',width:1706,height:960}]}};
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(homeStructuredData('en'))}}/><LandingPage language="en"/></>}
