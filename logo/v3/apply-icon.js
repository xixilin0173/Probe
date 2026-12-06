// 精确替换：只改侧栏品牌图标 + 浏览器标签图标，其他一字不动
const fs = require('fs');
const file = 'D:/DevTools/Probe/index.html';
const b64 = fs.readFileSync('D:/DevTools/Probe/logo/probe-app-icon-transparent.b64.txt', 'utf8').trim();
let h = fs.readFileSync(file, 'utf8');
const before = h.length;

function replaceOnce(html, oldStr, newStr, label) {
  const n = html.split(oldStr).length - 1;
  if (n !== 1) throw new Error(label + ': expected 1 occurrence, got ' + n);
  return html.replace(oldStr, newStr);
}

// 1) 浏览器标签图标：插在 <title> 前
h = replaceOnce(h, '<title>Probe · 本机软件图谱</title>',
  `<link rel="icon" type="image/png" href="data:image/png;base64,${b64}">\n<title>Probe · 本机软件图谱</title>`,
  'favicon');

// 2) 侧栏品牌图标：字母 P -> 图片
h = replaceOnce(h, '<span class="brand-ico">P</span>',
  `<img class="brand-ico" src="data:image/png;base64,${b64}" alt="Probe">`,
  'brand icon');

// 3) 对应的 CSS：去掉蓝底圆角，让透明图标直接显示
h = replaceOnce(h,
  '.brand-ico{width:26px;height:26px;border-radius:7px;background:var(--accent);flex:none;\n  display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:600}',
  '.brand-ico{width:26px;height:26px;flex:none;display:block}',
  'brand css');

fs.writeFileSync(file, h);
console.log('ok', before, '->', h.length, '(+' + (h.length - before) + ')');
