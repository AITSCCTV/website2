import {notFound} from 'next/navigation';
import CorporatePage from '@/components/CorporatePage';
import {routes,findRoute,metadataFor} from '@/lib/site-routes';
export const dynamicParams=false;
export function generateStaticParams(){return routes.map(r=>({slug:r.path.split('/')}))}
type Props={params:Promise<{slug:string[]}>};
export async function generateMetadata({params}:Props){const route=findRoute((await params).slug.join('/'));if(!route)notFound();return metadataFor(route,'zh')}
export default async function Page({params}:Props){const route=findRoute((await params).slug.join('/'));if(!route)notFound();return <CorporatePage route={route} language="zh"/>}
