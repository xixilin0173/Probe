// 侧栏图标随主题切换：浅色=蓝版，深色=白版。只改图标相关两处。
const fs = require('fs');
const file = 'D:/DevTools/Probe/index.html';
const OUT = 'D:/DevTools/Probe/logo';
const blue = fs.readFileSync(OUT+'/probe-icon-blue.b64.txt','utf8').trim();
const white = fs.readFileSync(OUT+'/probe-icon-white.b64.txt','utf8').trim();
let h = fs.readFileSync(file,'utf8');
const before = h.length;

function once(html, oldStr, newStr, label){
  const n = html.split(oldStr).length - 1;
  if(n!==1) throw new Error(label+': expected 1, got '+n);
  return html.replace(oldStr,newStr);
}

// 当前侧栏 img（蓝版单一图）→ 两个 img，按主题显示
h = once(h,
  `<img class="brand-ico" src="data:image/png;base64,${blue}" alt="Probe">`,
  `<img class="brand-ico ico-light" src="data:image/png;base64,${blue}" alt="Probe">\n      <img class="brand-ico ico-dark" src="data:image/png;base64,${white}" alt="Probe">`,
  'brand imgs');

// CSS：默认隐藏深色版，深色主题时互换
h = once(h,
  '.brand-ico{width:26px;height:26px;flex:none;display:block}',
  '.brand-ico{width:26px;height:26px;flex:none;display:block}\n'
  +'.brand-ico.ico-dark{display:none}\n'
  +'html[data-theme="dark"] .brand-ico.ico-light{display:none}\n'
  +'html[data-theme="dark"] .brand-ico.ico-dark{display:block}',
  'theme css');

fs.writeFileSync(file,h);
console.log('ok',before,'->',h.length,'(+'+(h.length-before)+')');
