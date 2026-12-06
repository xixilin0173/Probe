// 从透明底图标派生五个版本：蓝 / 白 / 白底板 / 白描边 / 深底板（纯 Node）
const fs = require('fs'), zlib = require('zlib');
const OUT = 'D:/DevTools/Probe/logo';

function crc32(buf){let t=crc32.table;if(!t){t=crc32.table=new Int32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c;}}let crc=-1;for(let i=0;i<buf.length;i++)crc=(crc>>>8)^t[(crc^buf[i])&0xff];return(crc^-1)>>>0;}
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length,0);const tt=Buffer.from(type,'ascii');const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(Buffer.concat([tt,data])),0);return Buffer.concat([len,tt,data,crc]);}
function decode(file){const buf=fs.readFileSync(file);let off=8,w=0,h=0,bd=0,ct=0,inter=0;const idat=[];while(off<buf.length){const len=buf.readUInt32BE(off),type=buf.toString('ascii',off+4,off+8),data=buf.subarray(off+8,off+8+len);if(type==='IHDR'){w=data.readUInt32BE(0);h=data.readUInt32BE(4);bd=data[8];ct=data[9];inter=data[12];}else if(type==='IDAT')idat.push(data);else if(type==='IEND')break;off+=12+len;}if(bd!==8||inter!==0)throw new Error('unsupported');const bpp=ct===6?4:ct===2?3:-1;if(bpp<0)throw new Error('ct '+ct);const raw=zlib.inflateSync(Buffer.concat(idat)),stride=w*bpp,out=Buffer.alloc(h*stride);let prev=Buffer.alloc(stride);for(let y=0;y<h;y++){const base=y*(stride+1),ft=raw[base],line=raw.subarray(base+1,base+1+stride),cur=out.subarray(y*stride,(y+1)*stride);line.copy(cur);for(let x=0;x<stride;x++){const a=x>=bpp?cur[x-bpp]:0,b=prev[x],c=x>=bpp?prev[x-bpp]:0;let v=cur[x];if(ft===1)v+=a;else if(ft===2)v+=b;else if(ft===3)v+=(a+b)>>1;else if(ft===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}cur[x]=v&0xff;}prev=cur;}return{w,h,bpp,pixels:out};}
function encode(w,h,pix){const stride=w*4,raw=Buffer.alloc(h*(stride+1));for(let y=0;y<h;y++){raw[y*(stride+1)]=0;pix.copy(raw,y*(stride+1)+1,y*stride,(y+1)*stride);}const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=6;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);}

const base = decode(OUT + '/probe-app-icon-transparent.png');
const W = base.w, H = base.h;
const alpha = new Uint8Array(W*H);
for (let i=0;i<W*H;i++) alpha[i] = base.pixels[i*4+3];

// 圆角矩形底板蒙版（半径 22 / 96）
function plateMask(x,y,r){const R=r;const cx=Math.min(Math.max(x,R),W-1-R),cy=Math.min(Math.max(y,R),H-1-R);const dx=x-cx,dy=y-cy;return dx*dx+dy*dy<=R*R?1:(Math.abs(x-cx)<=R&&Math.abs(y-cy)<=R?1:0);}
// 更精确：四角圆形，边内直行
function rounded(x,y,r){
  const inCorner = (x<r||x>W-1-r) && (y<r||y>H-1-r);
  if(!inCorner) return 1;
  const cx = x<r?r:W-1-r, cy = y<r?r:H-1-r;
  const dx=x-cx,dy=y-cy;
  return dx*dx+dy*dy<=r*r?1:0;
}
function blend(fg,fa,bg,ba){const a=fa+ba*(1-fa);if(a<=0)return[0,0,0,0];return[
  Math.round((fg[0]*fa+bg[0]*ba*(1-fa))/a),
  Math.round((fg[1]*fa+bg[1]*ba*(1-fa))/a),
  Math.round((fg[2]*fa+bg[2]*ba*(1-fa))/a),
  Math.round(a*255)];}

const BLUE=[8,80,248], WHITE=[255,255,255], DARK=[38,44,56];
const variants = {};

function make(name, paint){
  const pix=Buffer.alloc(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=y*W+x, a=alpha[i]/255;
    const c=paint(x,y,a);
    pix[i*4]=c[0];pix[i*4+1]=c[1];pix[i*4+2]=c[2];pix[i*4+3]=c[3];
  }
  const png=encode(W,H,pix);
  fs.writeFileSync(OUT+'/'+name,png);
  fs.writeFileSync(OUT+'/'+name.replace('.png','.b64.txt'),png.toString('base64'));
  variants[name]=png.length;
  console.log(name, png.length, 'bytes');
}

// 1 蓝版（透明底）
make('probe-icon-blue.png',(x,y,a)=>[...BLUE,Math.round(a*255)]);
// 2 白版（透明底，深色主题）
make('probe-icon-white.png',(x,y,a)=>[...WHITE,Math.round(a*255)]);
// 3 白底板 + 蓝图形
make('probe-icon-plate-light.png',(x,y,a)=>{
  const pa=rounded(x,y,22)?1:0;
  return blend(BLUE,a,WHITE,pa);
});
// 4 深底板 + 白图形
make('probe-icon-plate-dark.png',(x,y,a)=>{
  const pa=rounded(x,y,22)?1:0;
  return blend(WHITE,a,DARK,pa);
});
// 5 白描边 + 蓝图形：对 alpha 做 2px 膨胀得外圈
const dilated=new Uint8Array(W*H);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  let m=0;
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
    const yy=y+dy,xx=x+dx;
    if(yy<0||yy>=H||xx<0||xx>=W)continue;
    if(alpha[yy*W+xx]>m)m=alpha[yy*W+xx];
  }
  dilated[y*W+x]=m;
}
make('probe-icon-stroke.png',(x,y,a)=>{
  const i=y*W+x, da=dilated[i]/255;
  if(da<=a) return [...BLUE,Math.round(a*255)];
  // 外圈白，内部蓝
  return blend(BLUE,Math.min(1,a),WHITE,Math.min(1,da));
});

console.log('done');
