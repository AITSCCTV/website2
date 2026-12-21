import type {MetadataRoute} from 'next';
import {routes,absolute} from '@/lib/site-routes';
import type {Language} from '@/lib/i18n';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return ['',...routes.map(r=>r.path)].flatMap(path=>(['th','en','zh'] as Language[]).map(language=>({url:absolute(language,path),alternates:{languages:{th:absolute('th',path),en:absolute('en',path),'zh-Hans':absolute('zh',path),'x-default':absolute('th',path)}}})))}
