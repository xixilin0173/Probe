// 深色模式把侧栏图标反色：浅色=蓝底白图，深色=白底蓝图
const fs=require('fs');
const ROOT='D:/DevTools/Probe';
const OUT=ROOT+'/logo';
let h=fs.readFileSync(ROOT+'/index.html','utf8');
const blue=fs.readFileSync(OUT+'/probe-icon-brand-plate.b64.txt','utf8').trim();
const white=fs.readFileSync(OUT+'/probe-icon-plate-light.b64.txt','utf8').trim();
function once(h,o,n,label){const c=h.split(o).length-1;if(c!==1)throw new Error(label+' expected 1 got '+c);return h.replace(o,n);}

// 1) 单图 -> 双图（浅色蓝底 / 深色白底）
h=once(h,
  `<img class="brand-ico" src="data:image/png;base64,${blue}" alt="Probe">`,
  `<img class="brand-ico ico-light" src="data:image/png;base64,${blue}" alt="Probe"><img class="brand-ico ico-dark" src="data:image/png;base64,${white}" alt="Probe">`,
  'img');

// 2) CSS：默认隐藏深色版，深色主题互换
h=once(h,
  `.brand-ico{width:26px;height:26px;flex:none;display:block}`,
  `.brand-ico{width:26px;height:26px;flex:none;display:block}\n.brand-ico.ico-dark{display:none}\nhtml[data-theme="dark"] .brand-ico.ico-light{display:none}\nhtml[data-theme="dark"] .brand-ico.ico-dark{display:block}`,
  'css');

fs.writeFileSync(ROOT+'/index.html',h);
console.log('ok',fs.statSync(ROOT+'/index.html').size,'bytes');
