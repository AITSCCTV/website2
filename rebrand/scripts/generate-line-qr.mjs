import QRCode from 'qrcode';
import fs from 'node:fs/promises';
// Marketing-confirmed add-friend destination; no tracking or credentials.
const url='https://line.me/R/ti/p/@aitscctv';
await fs.writeFile('public/images/aits-line-qr.svg',await QRCode.toString(url,{type:'svg',margin:4,errorCorrectionLevel:'M',color:{dark:'#0D0F14',light:'#FFFFFF'}}));
console.log('Generated LINE QR for @aitscctv');
