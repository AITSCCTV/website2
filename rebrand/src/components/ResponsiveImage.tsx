import type {ComponentPropsWithRef} from 'react';
import enhancedAssets from '@/content/enhanced-assets.json';

const assets:Record<string,number[]> = enhancedAssets;

/** Keep a 2K master while allowing browsers to select a smaller, sharp derivative. */
export function responsiveImageProps(src:ComponentPropsWithRef<'img'>['src']){
 const key=typeof src==='string'?src.replace(/^\/website2\//,''):'';
 const widths=assets[key];
 const logo=/\/(clients|partners)\//.test(key)||key.includes('aits-logo');
 const generated=widths?.map(width=>`/website2/images/responsive/${key.replace(/^images\//,'').replace(/\.[^.]+$/,'').replaceAll('/','-')}-${width}.webp ${width}w`).join(', ');
 return {srcSet:generated,sizes:generated?(logo?'(max-width: 600px) 150px, 230px':'(max-width: 768px) 100vw, 1280px'):undefined};
}

export default function ResponsiveImage(props:ComponentPropsWithRef<'img'>){
 return <img {...responsiveImageProps(props.src)} {...props}/>;
}
