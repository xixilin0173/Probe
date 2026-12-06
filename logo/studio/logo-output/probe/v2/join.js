// 把三张 1024x1024 的 PNG 竖向拼成一张长图，中间留白间隔。纯 Node，无依赖。
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');
const dir = __dirname;
const files = ['probe-v2-a-needle-stem.png', 'probe-v2-b-short-probe.png', 'probe-v2-c-node-ray.png'];
const GAP = 48; // 中间间隔

function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  let crc = -1;
  for (let i = 0; i < buf.length; i++) crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xff];
  return (crc ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4); crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crcBuf]);
}
function decodePNG(file) {
  const buf = fs.readFileSync(file);
  let off = 8, w = 0, h = 0, bitDepth = 0, colorType = 0, interlace = 0;
  const idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString('ascii', off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); bitDepth = data[8]; colorType = data[9]; interlace = data[12]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    off += 12 + len;
  }
  if (bitDepth !== 8 || interlace !== 0 || (colorType !== 2 && colorType !== 6)) throw new Error('unsupported PNG');
  const bpp = colorType === 6 ? 4 : 3;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const out = Buffer.alloc(h * stride);
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const base = y * (stride + 1), ft = raw[base];
    const line = raw.subarray(base + 1, base + 1 + stride);
    const cur = out.subarray(y * stride, (y + 1) * stride);
    line.copy(cur);
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? cur[x - bpp] : 0, b = prev[x], c = x >= bpp ? prev[x - bpp] : 0;
      let v = cur[x];
      if (ft === 1) v += a; else if (ft === 2) v += b; else if (ft === 3) v += (a + b) >> 1;
      else if (ft === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 0xff;
    }
    prev = cur;
  }
  return { w, h, bpp, pixels: out };
}

const imgs = files.map(f => decodePNG(path.join(dir, f)));
const W = imgs[0].w;
if (imgs.some(im => im.w !== W)) throw new Error('width mismatch');
const H = imgs.reduce((s, im) => s + im.h, 0) + GAP * (imgs.length - 1);
const canvas = Buffer.alloc(W * H * 3, 255); // 白底

imgs.forEach((im, idx) => {
  const y0 = imgs.slice(0, idx).reduce((s, x) => s + x.h + GAP, 0);
  for (let y = 0; y < im.h; y++) {
    for (let x = 0; x < im.w; x++) {
      const si = (y * im.w + x) * im.bpp;
      const di = ((y0 + y) * W + x) * 3;
      canvas[di] = im.pixels[si];
      canvas[di + 1] = im.pixels[si + 1];
      canvas[di + 2] = im.pixels[si + 2];
    }
  }
});

const stride = W * 3;
const raw = Buffer.alloc(H * (stride + 1));
for (let y = 0; y < H; y++) { raw[y * (stride + 1)] = 0; canvas.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride); }
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
const out = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))
]);
const dest = path.join(dir, 'Probe-三变体-长图.png');
fs.writeFileSync(dest, out);
console.log('ok', W + 'x' + H, (out.length / 1024).toFixed(0) + 'KB');
