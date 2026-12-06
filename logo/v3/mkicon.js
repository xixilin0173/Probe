// 把 v2-a 白底 PNG 转成透明底的品牌蓝图标（纯 Node，无依赖）
const fs = require('fs'), zlib = require('zlib'), path = require('path');

function crc32(buf) {
  let t = crc32.table;
  if (!t) { t = crc32.table = new Int32Array(256);
    for (let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c;} }
  let crc = -1;
  for (let i=0;i<buf.length;i++) crc = (crc>>>8) ^ t[(crc^buf[i])&0xff];
  return (crc^-1)>>>0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length,0);
  const tt = Buffer.from(type,'ascii');
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([tt,data])),0);
  return Buffer.concat([len,tt,data,crc]);
}
function decode(file) {
  const buf = fs.readFileSync(file);
  let off=8,w=0,h=0,bd=0,ct=0,inter=0; const idat=[];
  while(off<buf.length){
    const len=buf.readUInt32BE(off), type=buf.toString('ascii',off+4,off+8), data=buf.subarray(off+8,off+8+len);
    if(type==='IHDR'){w=data.readUInt32BE(0);h=data.readUInt32BE(4);bd=data[8];ct=data[9];inter=data[12];}
    else if(type==='IDAT') idat.push(data);
    else if(type==='IEND') break;
    off+=12+len;
  }
  if(bd!==8||inter!==0) throw new Error('unsupported png');
  const bpp = ct===6?4:ct===2?3:ct===0?1:ct===4?2:-1;
  if(bpp<0) throw new Error('unsupported colorType '+ct);
  const raw=zlib.inflateSync(Buffer.concat(idat)), stride=w*bpp, out=Buffer.alloc(h*stride);
  let prev=Buffer.alloc(stride);
  for(let y=0;y<h;y++){
    const base=y*(stride+1), ft=raw[base], line=raw.subarray(base+1,base+1+stride), cur=out.subarray(y*stride,(y+1)*stride);
    line.copy(cur);
    for(let x=0;x<stride;x++){
      const a=x>=bpp?cur[x-bpp]:0, b=prev[x], c=x>=bpp?prev[x-bpp]:0;
      let v=cur[x];
      if(ft===1)v+=a; else if(ft===2)v+=b; else if(ft===3)v+=(a+b)>>1;
      else if(ft===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
      cur[x]=v&0xff;
    }
    prev=cur;
  }
  return {w,h,bpp,pixels:out};
}
function encode(w,h,pixels) {
  const stride=w*4, raw=Buffer.alloc(h*(stride+1));
  for(let y=0;y<h;y++){raw[y*(stride+1)]=0;pixels.copy(raw,y*(stride+1)+1,y*stride,(y+1)*stride);}
  const ihdr=Buffer.alloc(13); ihdr.writeUInt32BE(w,0); ihdr.writeUInt32BE(h,4); ihdr[8]=8; ihdr[9]=6;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);
}

const src = 'D:/DevTools/Probe/logo/studio/logo-output/probe/v2/probe-v2-a-needle-stem.png';
const img = decode(src);
console.log('source', img.w+'x'+img.h, 'bpp', img.bpp);

// 主色取样：取所有"明显非白"像素的中位数颜色
const hist = new Map();
for (let i=0;i<img.pixels.length;i+=img.bpp) {
  const r=img.pixels[i],g=img.pixels[i+1],b=img.pixels[i+2];
  if (r>245&&g>245&&b>245) continue;
  const key = (r>>3<<10)|(g>>3<<5)|(b>>3);
  hist.set(key,(hist.get(key)||0)+1);
}
const top = [...hist.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,v])=>{
  const r=((k>>10)&31)*8, g=((k>>5)&31)*8, b=(k&31)*8;
  return [r,g,b,v];
});
console.log('dominant non-white colors:', JSON.stringify(top));

// 用取样主色做覆盖率反推：pixel = mark*a + white*(1-a)
const [mr,mg,mb] = top[0];
const SIZE = 96; // 侧栏 26px 显示，96 足够 3x 清晰度
const out = Buffer.alloc(SIZE*SIZE*4);
const sx = img.w/SIZE, sy = img.h/SIZE;
for (let y=0;y<SIZE;y++) {
  for (let x=0;x<SIZE;x++) {
    let r=0,g=0,b=0,n=0;
    const x0=Math.floor(x*sx),x1=Math.floor((x+1)*sx),y0=Math.floor(y*sy),y1=Math.floor((y+1)*sy);
    for(let yy=y0;yy<y1;yy++) for(let xx=x0;xx<x1;xx++){
      const i=(yy*img.w+xx)*img.bpp;
      r+=img.pixels[i];g+=img.pixels[i+1];b+=img.pixels[i+2];n++;
    }
    r/=n;g/=n;b/=n;
    // 覆盖率取三个通道中最可靠的一个（差异最大的通道）
    // 主色蓝分量 248 太接近白色 255，该通道不可靠，只用红/绿反推覆盖率
    const ar=(255-r)/Math.max(1,255-mr), ag=(255-g)/Math.max(1,255-mg);
    let a=Math.max(ar,ag);
    // 清掉 AI 生成图的浅色底噪：低覆盖率直接归零，高覆盖率归满
    if (a < 0.13) a = 0;
    else if (a > 0.93) a = 1;
    a=Math.min(1,Math.max(0,a));
    const o=(y*SIZE+x)*4;
    out[o]=mr;out[o+1]=mg;out[o+2]=mb;out[o+3]=Math.round(a*255);
  }
}
const png = encode(SIZE,SIZE,out);
fs.writeFileSync('D:/DevTools/Probe/logo/probe-app-icon-transparent.png', png);
fs.writeFileSync('D:/DevTools/Probe/logo/probe-app-icon-transparent.b64.txt', png.toString('base64'));
console.log('wrote icon', png.length, 'bytes; base64', (png.length*4/3|0), 'chars');
