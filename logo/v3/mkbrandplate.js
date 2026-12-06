// 蓝底白图：白图形 + 圆角蓝色底板。纯 Node。
const fs=require('fs'),zlib=require('zlib');
const OUT='D:/DevTools/Probe/logo';
function crc32(buf){let t=crc32.table;if(!t){t=crc32.table=new Int32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c;}}let crc=-1;for(let i=0;i<buf.length;i++)crc=(crc>>>8)^t[(crc^buf[i])&0xff];return(crc^-1)>>>0;}
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length,0);const tt=Buffer.from(type,'ascii');const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(Buffer.concat([tt,data])),0);return Buffer.concat([len,tt,data,crc]);}
function decode(file){const buf=fs.readFileSync(file);let off=8,w=0,h=0,bd=0,ct=0,inter=0;const idat=[];while(off<buf.length){const len=buf.readUInt32BE(off),type=buf.toString('ascii',off+4,off+8),data=buf.subarray(off+8,off+8+len);if(type==='IHDR'){w=data.readUInt32BE(0);h=data.readUInt32BE(4);bd=data[8];ct=data[9];inter=data[12];}else if(type==='IDAT')idat.push(data);else if(type==='IEND')break;off+=12+len;}const bpp=ct===6?4:ct===2?3:-1;const raw=zlib.inflateSync(Buffer.concat(idat)),stride=w*bpp,out=Buffer.alloc(h*stride);let prev=Buffer.alloc(stride);for(let y=0;y<h;y++){const base=y*(stride+1),ft=raw[base],line=raw.subarray(base+1,base+1+stride),cur=out.subarray(y*stride,(y+1)*stride);line.copy(cur);for(let x=0;x<stride;x++){const a=x>=bpp?cur[x-bpp]:0,b=prev[x],c=x>=bpp?prev[x-bpp]:0;let v=cur[x];if(ft===1)v+=a;else if(ft===2)v+=b;else if(ft===3)v+=(a+b)>>1;else if(ft===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}cur[x]=v&0xff;}prev=cur;}return{w,h,bpp,pixels:out};}
function encode(w,h,pix){const stride=w*4,raw=Buffer.alloc(h*(stride+1));for(let y=0;y<h;y++){raw[y*(stride+1)]=0;pix.copy(raw,y*(stride+1)+1,y*stride,(y+1)*stride);}const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=6;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);}

// 用白色透明图形；底板用图标主色蓝 #0850F8（与图形原色一致）
const glyph=decode(OUT+'/probe-icon-white.png');
const W=glyph.w,H=glyph.h,R=22;
const BLUE=[8,80,248];
const pix=Buffer.alloc(W*H*4);
function rounded(x,y){const corner=(x<R||x>W-1-R)&&(y<R||y>H-1-R);if(!corner)return 1;const cx=x<R?R:W-1-R,cy=y<R?R:H-1-R;const dx=x-cx,dy=y-cy;return dx*dx+dy*dy<=R*R?1:0;}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=y*W+x, ga=glyph.pixels[i*4+3]/255, pa=rounded(x,y)?1:0;
  // 先铺蓝底（不透明度 pa），再把白图形按 ga 叠上去
  const a=ga+pa*(1-ga);
  const r=(255*ga+BLUE[0]*pa*(1-ga))/a;
  const g=(255*ga+BLUE[1]*pa*(1-ga))/a;
  const b=(255*ga+BLUE[2]*pa*(1-ga))/a;
  pix[i*4]=Math.round(r);pix[i*4+1]=Math.round(g);pix[i*4+2]=Math.round(b);pix[i*4+3]=Math.round(a*255);
}
const png=encode(W,H,pix);
fs.writeFileSync(OUT+'/probe-icon-brand-plate.png',png);
fs.writeFileSync(OUT+'/probe-icon-brand-plate.b64.txt',png.toString('base64'));
console.log('wrote',png.length,'bytes');
