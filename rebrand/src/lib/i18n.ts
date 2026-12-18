import zh from '@/locales/zh.json';
export type Language='th'|'en'|'zh';
export const translate=(language:Language)=>(english:string,thai:string,chinese?:string)=>language==='th'?thai:language==='zh'?(chinese??(zh as Record<string,string>)[english]??english):english;
export const localePath=(language:Language)=>language==='th'?'':language+'/';
