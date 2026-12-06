// 从蓝底白图生成多尺寸 ICO，并改桌面 .url 图标 + 网页 favicon（纯 Node）
const fs = require('fs'), zlib = require('zlib');
const OUT = 'D:/DevTools/Probe/logo';
const ROOT = 'D:/DevTools/Probe';
const URL_FILE = 'C:/Users/lin/Desktop/Probe.url';

function crc32b(buf){
  let t=crc32b.table;
  if(!t){t=crc32b.table=new Int32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);t[n]=c;}}
  let crc=-1;for(let i=0;i<buf.length;i++)crc=(crc>>>8)^t[(crc^buf[i])&0xff];
  return (crc^-1)>>>0;
}
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length,0);const tt=Buffer.from(type,'ascii');const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32b(Buffer.concat([tt,data])),0);return Buffer.concat([len,tt,data,crc]);}
function decode(file){const buf=fs.readFileSync(file);let off=8,w=0,h=0,bd=0,ct=0,inter=0;const idat=[];while(off<buf.length){const len=buf.readUInt32BE(off),type=buf.toString('ascii',off+4,off+8),data=buf.subarray(off+8,off+8+len);if(type==='IHDR'){w=data.readUInt32BE(0);h=data.readUInt32BE(4);bd=data[8];ct=data[9];inter=data[12];}else if(type==='IDAT')idat.push(data);else if(type==='IEND')break;off+=12+len;}if(bd!==8||inter!==0)throw new Error('unsupported png');const bpp=ct===6?4:ct===2?3:ct===0?1:-1;if(bpp<0)throw new Error('unsupported ct '+ct);const raw=zlib.inflateSync(Buffer.concat(idat)),stride=w*bpp,out=Buffer.alloc(h*stride);let prev=Buffer.alloc(stride);for(let y=0;y<h;y++){const base=y*(stride+1),ft=raw[base],line=raw.subarray(base+1,base+1+stride),cur=out.subarray(y*stride,(y+1)*stride);line.copy(cur);for(let x=0;x<stride;x++){const a=x>=bpp?cur[x-bpp]:0,b=prev[x],c=x>=bpp?prev[x-bpp]:0;let v=cur[x];if(ft===1)v+=a;else if(ft===2)v+=b;else if(ft===3)v+=(a+b)>>1;else if(ft===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}cur[x]=v&0xff;}prev=cur;}return{w,h,bpp,pixels:out};}
function encode(w,h,pix){const stride=w*4,raw=Buffer.alloc(h*(stride+1));for(let y=0;y<h;y++){raw[y*(stride+1)]=0;pix.copy(raw,y*(stride+1)+1,y*stride,(y+1)*stride);}const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=6;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);}

// 1) 从原始 1024 图生成 256px 蓝底白图（与侧栏图标同一套配色/圆角比例）
const src = decode(ROOT+'/logo/studio/logo-output/probe/v2/probe-v2-a-needle-stem.png');
const BLUE=[8,80,248]; // #0850F8，与侧栏蓝底白图一致
const S=256, R=59;     // 圆角半径按 22/96*256 比例
const base=Buffer.alloc(S*S*4);
const sx=src.w/S, sy=src.h/S;
for(let y=0;y<S;y++)for(let x=0;x<S;x++){
  let r=0,g=0,n=0;
  const x0=Math.floor(x*sx),x1=Math.floor((x+1)*sx),y0=Math.floor(y*sy),y1=Math.floor((y+1)*sy);
  for(let yy=y0;yy<y1;yy++)for(let xx=x0;xx<x1;xx++){const i=(yy*src.w+xx)*src.bpp;r+=src.pixels[i];g+=src.pixels[i+1];n++;}
  r/=n;g/=n;
  const ar=(255-r)/(255-BLUE[0]), ag=(255-g)/(255-BLUE[1]);
  let a=Math.max(ar,ag);
  if(a<0.13)a=0;else if(a>0.93)a=1;a=Math.min(1,Math.max(0,a));
  const corner=(x<R||x>S-1-R)&&(y<R||y>S-1-R);
  let pa=1;
  if(corner){const cx=x<R?R:S-1-R,cy=y<R?R:S-1-R,dx=x-cx,dy=y-cy;pa=dx*dx+dy*dy<=R*R?1:0;}
  const o=(y*S+x)*4, aa=a+pa*(1-a);
  if(aa>0){base[o]=Math.round((255*a+BLUE[0]*pa*(1-a))/aa);base[o+1]=Math.round((255*a+BLUE[1]*pa*(1-a))/aa);base[o+2]=Math.round((255*a+BLUE[2]*pa*(1-a))/aa);base[o+3]=Math.round(aa*255);}
}

// 2) 面积平均缩放（预乘 alpha，避免边缘黑边）
function resize(pix,sw,sh,dw,dh){const out=Buffer.alloc(dw*dh*4);for(let y=0;y<dh;y++)for(let x=0;x<dw;x++){const x0=Math.floor(x*sw/dw),x1=Math.max(x0+1,Math.floor((x+1)*sw/dw)),y0=Math.floor(y*sh/dh),y1=Math.max(y0+1,Math.floor((y+1)*sh/dh));let pr=0,pg=0,pb=0,pa=0,n=0;for(let yy=y0;yy<y1;yy++)for(let xx=x0;xx<x1;xx++){const i=(yy*sw+xx)*4,a=pix[i+3]/255;pr+=pix[i]*a;pg+=pix[i+1]*a;pb+=pix[i+2]*a;pa+=a;n++;}const i=(y*dw+x)*4;if(pa>0){out[i]=Math.round(pr/pa);out[i+1]=Math.round(pg/pa);out[i+2]=Math.round(pb/pa);out[i+3]=Math.round(pa/n*255);}}return out;}

// 3) 组装 ICO（PNG 条目，16/32/48/256）
const sizes=[16,32,48,256];
const imgs=sizes.map(s=>({s,png:encode(s,s,s===256?base:resize(base,S,S,s,s))}));
const dir=Buffer.alloc(6);dir.writeUInt16LE(0,0);dir.writeUInt16LE(1,2);dir.writeUInt16LE(imgs.length,4);
const ent=Buffer.alloc(16*imgs.length);let off=6+16*imgs.length;
imgs.forEach((im,i)=>{const e=ent.subarray(i*16,(i+1)*16);e[0]=im.s===256?0:im.s;e[1]=im.s===256?0:im.s;e.writeUInt16LE(1,4);e.writeUInt16LE(32,6);e.writeUInt32LE(im.png.length,8);e.writeUInt32LE(off,12);off+=im.png.length;});
const ico=Buffer.concat([dir,ent,...imgs.map(i=>i.png)]);
fs.writeFileSync(ROOT+'/probe-icon.ico',ico);
console.log('ICO written:',ico.length,'bytes', imgs.map(i=>i.s+':'+i.png.length).join(' '));

// 4) 备份 + 改桌面 .url
fs.copyFileSync(URL_FILE, ROOT+'/Probe.url.bak');
let u=fs.readFileSync(URL_FILE,'utf8');
const oldLine='IconFile=D:\\DevTools\\Probe\\center-icon.ico';
const newLine='IconFile=D:\\DevTools\\Probe\\probe-icon.ico';
if((u.split(oldLine).length-1)!==1) throw new Error('url IconFile count != 1');
u=u.replace(oldLine,newLine);
fs.writeFileSync(URL_FILE,u);
console.log('desktop url updated');

// 5) 备份 + 换网页 favicon 为蓝底白图
fs.copyFileSync(ROOT+'/index.html', ROOT+'/index.html.bak.5');
const b64=fs.readFileSync(OUT+'/probe-icon-brand-plate.b64.txt','utf8').trim();
let h=fs.readFileSync(ROOT+'/index.html','utf8');
const re=/href="data:image\/png;base64,[A-Za-z0-9+/=]+"/g;
const m=h.match(re);
if(!m||m.length!==1) throw new Error('favicon count != 1, got '+(m?m.length:0));
h=h.replace(re,'href="data:image/png;base64,'+b64+'"');
fs.writeFileSync(ROOT+'/index.html',h);
console.log('favicon updated, html',fs.statSync(ROOT+'/index.html').size,'bytes');
