// 简化：删掉第二张白图，改成 CSS filter 反色。只改图标相关三处。
const fs = require('fs');
const file = 'D:/DevTools/Probe/index.html';
const OUT = 'D:/DevTools/Probe/logo';
const blue = fs.readFileSync(OUT+'/probe-icon-blue.b64.txt','utf8').trim();
let h = fs.readFileSync(file,'utf8');
const before = h.length;

function once(html, oldStr, newStr, label){
  const n = html.split(oldStr).length - 1;
  if(n!==1) throw new Error(label+': expected 1, got '+n);
  return html.replace(oldStr,newStr);
}

// 1) 两张 img -> 一张（蓝版）
h = once(h,
  `<img class="brand-ico ico-light" src="data:image/png;base64,${blue}" alt="Probe">\n      <img class="brand-ico ico-dark" src="data:image/png;base64,${fs.readFileSync(OUT+'/probe-icon-white.b64.txt','utf8').trim()}" alt="Probe">`,
  `<img class="brand-ico" src="data:image/png;base64,${blue}" alt="Probe">`,
  'imgs');

// 2) 三条显示规则 -> 一条 filter 反色规则（深色主题把蓝变白）
h = once(h,
  '.brand-ico.ico-dark{display:none}\n'
  +'html[data-theme="dark"] .brand-ico.ico-light{display:none}\n'
  +'html[data-theme="dark"] .brand-ico.ico-dark{display:block}',
  'html[data-theme="dark"] .brand-ico{filter:brightness(0) invert(1)}',
  'css');

fs.writeFileSync(file,h);
console.log('ok',before,'->',h.length,'('+(h.length-before)+')');
