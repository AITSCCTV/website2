import type {MetadataRoute} from 'next';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return ['','en/'].map(locale=>({url:`https://aitscctv.github.io/website2/${locale}`,alternates:{languages:{th:'https://aitscctv.github.io/website2/',en:'https://aitscctv.github.io/website2/en/'}}}))}
