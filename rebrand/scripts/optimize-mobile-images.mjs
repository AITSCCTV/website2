import fs from 'node:fs';import sharp from 'sharp';
const files=['camera-entrance.png',...fs.readdirSync('public/images/clients').filter(f=>/^client-\d+\.png$/.test(f)).map(f=>'clients/'+f)];
for(const file of files){const target=file.replace(/\.png$/,'.webp');await sharp('public/images/'+file).resize(file.startsWith('clients/')?{height:208,withoutEnlargement:true}:undefined).webp({lossless:true}).toFile('public/images/'+target);console.log(file,fs.statSync('public/images/'+file).size,'→',fs.statSync('public/images/'+target).size)}
