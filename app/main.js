/**
 * Probe · Electron 主进程
 * 作用：开一个独立的客户端窗口，加载Probe页面；
 *       并提供「检测新装软件」能力（读 Windows 注册表卸载表）。
 */
const { app, BrowserWindow, Menu, ipcMain, nativeImage, dialog, clipboard, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { execFile } = require('child_process');

// ---- 数据文件位置（开发时放Probe目录，打包后放用户数据目录） ----
function dataDir() {
  // 打包后程序目录是只读的 asar，写不进去，一律用用户数据目录
  if (app.isPackaged) return app.getPath('userData');
  const devDir = path.join(__dirname, '..');
  try { fs.accessSync(devDir, fs.constants.W_OK); return devDir; }
  catch (e) { return app.getPath('userData'); }
}
// ---- 数据文件：没有 data.js 就先用模板复制一份，克隆下来不用手动改名 ----
function dataFile() {
  const file = path.join(dataDir(), 'data.js');
  try {
    if (!fs.existsSync(file)) {
      const srcs = [
        path.join(dataDir(), 'data.example.js'),
        path.join(process.resourcesPath || '', 'app-files', 'data.example.js')
      ];
      for (const src of srcs) {
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, file);
          console.log('[data] 已从模板生成 data.js：' + file);
          break;
        }
      }
    }
  } catch (e) { console.error('[data] 生成 data.js 失败：', e.message); }
  return file;
}
function baselineFile() { return path.join(dataDir(), 'detect-baseline.json'); }
function pendingFile()  { return path.join(dataDir(), 'pending.json'); }
function ignoredFile()  { return path.join(dataDir(), 'detect-ignored.json'); }

function readJson(file, dflt) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return dflt; }
}
function writeJson(file, data) {
  try { fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8'); return true; }
  catch (e) { console.error('[data] write failed:', file, e.message); return false; }
}

// ---- 注册表登记名与实际程序名不符时，在这里纠正 ----
// 键 = 注册表 DisplayName 的小写形式；值 = 账本里该显示的名字
const NAME_FIX = {
  'grok build (user)': 'Cursor'
};

// ---- 读 Windows 注册表卸载表（覆盖所有盘，只要走正常安装流程就会登记） ----
const PS_SCRIPT = [
  '[Console]::OutputEncoding=[System.Text.Encoding]::UTF8;',
  "$p=@('HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*',",
  "'HKLM:\\SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*',",
  "'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*');",
  'Get-ItemProperty $p -ErrorAction SilentlyContinue |',
  'Where-Object { $_.DisplayName } |',
  'Select-Object DisplayName,DisplayVersion,InstallLocation,SystemComponent,ReleaseType,DisplayIcon,InstallDate |',
  'ConvertTo-Json -Compress -Depth 3'
].join('');

// 用本地日期，避免 toISOString 的 UTC 日期在跨午夜时差一天
function localYMD(t) {
  var d = new Date(t);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
// 注册表里很多软件没写 InstallDate，用安装目录的创建时间兜底
function dirBirth(p) {
  if (!p) return '';
  try {
    var s = String(p).trim().replace(/"/g, '');
    s = s.split(',')[0].trim();                       // DisplayIcon 常带 ",0"
    if (!/^[a-zA-Z]:[\\/]/.test(s)) return '';
    var st = fs.statSync(s);
    if (!st.isDirectory()) s = path.dirname(s);
    var d = fs.statSync(s);
    var t = d.birthtime || d.ctime;
    return t ? localYMD(t) : '';
  } catch (e) { return ''; }
}
function normDate(v) {
  var s = String(v || '').trim();
  if (/^\d{8}$/.test(s)) return s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6, 8);
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  return '';
}

// 从注册表的 DisplayIcon 提取 exe 图标，转成 dataURL 给界面显示
var iconCache = {};
function appIcon(iconStr, location) {
  var raw = String(iconStr || '').trim();
  if (!raw) return '';
  if (iconCache[raw]) return iconCache[raw];
  var p = raw.replace(/"/g, '').split(',')[0].trim();   // 去掉引号和 ,0 之类的索引
  if (!/^[a-zA-Z]:[\\/]/.test(p) || !fs.existsSync(p)) {
    // DisplayIcon 有时指向不存在的路径，去安装目录里找任意 exe 兜底
    var dir = '';
    if (/^[a-zA-Z]:[\\/]/.test(p)) dir = path.dirname(p);
    else if (location && /^[a-zA-Z]:[\\/]/.test(String(location))) dir = String(location).replace(/"/g, '').trim();
    if (dir && fs.existsSync(dir)) {
      try {
        var found = fs.readdirSync(dir).filter(function (f) { return /\.exe$/i.test(f) && !/unins|setup|update/i.test(f); });
        if (found.length) p = path.join(dir, found[0]);
      } catch (e) {}
    }
    if (!fs.existsSync(p)) { iconCache[raw] = ''; return ''; }
  }
  try {
    var img = nativeImage.createFromPath(p);
    if (img.isEmpty()) { iconCache[raw] = ''; return ''; }
    img = img.resize({ width: 32, height: 32, quality: 'good' });
    var url = img.toDataURL();
    iconCache[raw] = url;
    return url;
  } catch (e) { iconCache[raw] = ''; return ''; }
}

function listInstalled() {
  return new Promise(function (resolve) {
    execFile('powershell.exe',
      ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', PS_SCRIPT],
      { maxBuffer: 16 * 1024 * 1024, windowsHide: true, encoding: 'utf8' },
      function (err, stdout, stderr) {
        if (err && !stdout) {
          return resolve({ ok: false, error: (stderr || err.message || '').toString().slice(0, 400) });
        }
        var text = (stdout || '').trim();
        if (!text) return resolve({ ok: true, items: [] });
        var raw;
        try { raw = JSON.parse(text); } catch (e) {
          return resolve({ ok: false, error: '注册表数据解析失败' });
        }
        if (!Array.isArray(raw)) raw = [raw];

        var seen = {};
        var items = [];
        raw.forEach(function (r) {
          var name = String(r.DisplayName || '').trim();
          if (!name) return;
          var fixed = NAME_FIX[name.toLowerCase()];
          if (fixed) name = fixed;                                                         // 注册名写错的，换成实际程序名
          if (String(r.SystemComponent || '') === '1') return;                              // 系统组件不提示
          if (/^(Security Update|Update for|Hotfix for|KB\d{5,})/i.test(name)) return;      // 补丁不提示
          if (String(r.ReleaseType || '').toLowerCase() === 'update') return;
          var key = name.toLowerCase();
          if (seen[key]) return;
          seen[key] = 1;
          var icon = String(r.DisplayIcon || '').trim();
          var loc = String(r.InstallLocation || '').trim();
          var when = normDate(r.InstallDate) || dirBirth(loc) || dirBirth(icon);
          items.push({
            name: name,
            version: String(r.DisplayVersion || '').trim(),
            location: loc,
            icon: icon,
            installed: when
          });
        });
        items.sort(function (a, b) { return a.name.localeCompare(b.name, 'zh'); });
        resolve({ ok: true, items: items });
      });
  });
}

// ---- 读主表 data.js 里已登记的软件（不依赖任何缓存/基准文件） ----
function readSoftwareList() {
  var file = dataFile();
  var text;
  try { text = fs.readFileSync(file, 'utf8'); }
  catch (e) { return { ok: false, error: '读不到 data.js：' + e.message }; }
  try {
    var w = {};
    new Function('window', text)(w);
    var data = w.WB_DATA || {};
    var list = (data.software || []).map(function (s) {
      return {
        id: s.id || '',
        name: (s.basic && s.basic.name) || '',
        version: (s.basic && s.basic.version) || '',
        installDate: s.installDate || '',
        tags: Array.isArray(s.tags) ? s.tags : []
      };
    });
    var skills = (data.skills || []).map(function (s) {
      var dm = String(s.meta || '').match(/\d{4}-\d{2}-\d{2}/);
      return { id: s.id || '', name: s.name || '', version: s.version || '', path: s.path || '', installDate: dm ? dm[0] : '' };
    });
    return { ok: true, list: list.filter(function (x) { return x.name; }), skills: skills, file: file };
  } catch (e) {
    return { ok: false, error: 'data.js 解析失败：' + e.message };
  }
}

/* ============================================================
   扫描 WorkBuddy 自己的 Skill 和插件
   —— 这两类不在 Windows 注册表里，只看注册表永远发现不了。
   ============================================================ */
function homeDir() {
  return process.env.USERPROFILE || require('os').homedir();
}
function wbRoot() { return path.join(homeDir(), '.workbuddy'); }

// 读 SKILL.md 开头 --- 之间的键值（只取单行字段，够用了）
function frontMatter(txt) {
  var m = String(txt || '').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  var o = {};
  m[1].split(/\r?\n/).forEach(function (line) {
    var kv = line.match(/^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$/);
    if (!kv) return;
    o[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
  });
  return o;
}

// description 常写成 YAML 折叠块（description: > 然后换行缩进），
// 只取单行会剩下一个 ">"，这里把缩进段落并成一句
function pickDesc(head, fm) {
  var d = String(fm.description || '').trim();
  if (/^[>|][+-]?$/.test(d)) {
    var m = String(head || '').match(/description:\s*[>|][+-]?\s*\r?\n((?:[ \t]+.*\r?\n?)+)/);
    d = m ? m[1] : '';
  }
  return d.replace(/\s+/g, ' ').trim().slice(0, 600);
}

function scanSkills() {
  var base = path.join(wbRoot(), 'skills');
  var out = [];
  var dirs = [];
  try { dirs = fs.readdirSync(base); } catch (e) { return out; }
  dirs.forEach(function (d) {
    var dir = path.join(base, d);
    var md = path.join(dir, 'SKILL.md');
    if (!fs.existsSync(md)) return;
    var fm = {}, meta = {};
    try { fm = frontMatter(fs.readFileSync(md, 'utf8')); } catch (e) {}
    meta = readJson(path.join(dir, '_skillhub_meta.json'), {}) || {};
    var when = '';
    if (meta.installedAt) { try { when = localYMD(new Date(Number(meta.installedAt))); } catch (e) {} }
    if (!when) { try { when = localYMD(fs.statSync(dir).birthtime); } catch (e) {} }
    out.push({
      kind: 'skill',
      id: String(fm.name || d),
      name: String(meta.name || fm.display_name || fm.name || d),
      version: String(fm.version || meta.version || ''),
      location: dir,
      installed: when,
      desc: String(fm.description_zh || fm.description || '').trim()
    });
  });
  return out;
}

function scanPlugins() {
  var file = path.join(wbRoot(), 'plugins', 'installed_plugins.json');
  var j = readJson(file, null);
  var out = [];
  if (!j || !j.plugins) return out;
  Object.keys(j.plugins).forEach(function (key) {
    var market = String(key).split('@')[1] || '';
    if (market === 'workbuddy-builtin') return;              // 客户端自带的，不算你新装
    var arr = j.plugins[key];
    if (!arr || !arr.length) return;
    var rec = arr[arr.length - 1] || {};
    var when = '';
    if (rec.installedAt) { try { when = localYMD(new Date(rec.installedAt)); } catch (e) {} }
    var ver = String(rec.resolvedVersion || rec.version || '');
    ver = ver.split('+')[0];                                  // 去掉 +wb.xxxx 那串长哈希
    out.push({
      kind: 'plugin',
      id: String(key),
      name: String(key).split('@')[0],
      version: ver,
      location: String(rec.installPath || ''),
      installed: when,
      desc: market
    });
  });
  return out;
}

// 名字归一：去空格和常见符号，避免「网易云音乐」和「网易云音乐 X」被当成两个
function normName(n) {
  return String(n || '').toLowerCase().replace(/[\s\-_()（）\[\]【】·・.,，、]/g, '');
}

// ---- IPC：检测「这台电脑上有、但Probe里还没录」的软件 / Skill / 插件 ----
// 没有忽略名单：只要没录，每次点检测都会问；录过的（在主表里）不问
ipcMain.handle('detect-software', async function () {
  var scan = await listInstalled();
  var cur = readSoftwareList();
  if (!cur.ok) return { ok: false, error: cur.error };

  var known = cur.list.map(function (s) { return normName(s.name); });
  var knownSkill = {};
  (cur.skills || []).forEach(function (s) {
    if (s.id) knownSkill[normName(s.id)] = 1;
    if (s.name) knownSkill[normName(s.name)] = 1;
  });

  var items = scan.ok ? (scan.items || []) : [];
  var added = items.filter(function (it) {
    var k = normName(it.name);
    if (!k) return false;
    return !known.some(function (n) { return n && (n === k || n.indexOf(k) >= 0 || k.indexOf(n) >= 0); });
  });
  // 附上软件图标（抓不到就留空，界面显示首字母占位）
  added.forEach(function (it) { it.iconData = appIcon(it.icon, it.location); });

  // Skill 和插件不在注册表里，单独扫 WorkBuddy 自己的目录
  var extra = scanSkills().concat(scanPlugins()).filter(function (it) {
    var k = normName(it.name), i = normName(it.id);
    if (!k) return false;
    if (knownSkill[k] || knownSkill[i]) return false;
    return !known.some(function (n) { return n && n === k; });
  });
  extra.forEach(function (it) { it.iconData = ''; });

  return {
    ok: true,
    total: items.length + extra.length,
    added: added.concat(extra),
    recorded: cur.list.length + (cur.skills || []).length,
    regError: scan.ok ? '' : (scan.error || '读不到注册表')
  };
});

// ---- IPC：后台管理读软件清单 ----
ipcMain.handle('list-software', function () {
  var r = readSoftwareList();
  if (!r.ok) return { ok: false, list: [], error: r.error || '' };
  // 后台「分类与标签」要看到和前台一样的东西：软件 + Skill 都给它
  var list = (r.list || []).slice();
  (r.skills || []).forEach(function (s) {
    list.push({ id: s.id, name: s.name, version: s.version, installDate: s.installDate || '', tags: ['WorkBuddy技能'], cat: 'skill' });
  });
  return { ok: true, list: list, error: '' };
});

/* ============================================================
   Skill 中央库（只读）
   —— 扫「中央库」和各 AI 的 skill 目录，按文件夹名对号。
   —— 状态全靠实时扫目录推出来，不写进 data.js，所以外面的改动永远反映得准。
   —— 这里只读，不建链接、不改任何文件。
   ============================================================ */
var AGENT_DIRS = [
  { id: 'workbuddy', name: 'WorkBuddy', parts: ['.workbuddy', 'skills'] },
  { id: 'claude', name: 'Claude Code', parts: ['.claude', 'skills'] },
  { id: 'agents', name: 'Codex', parts: ['.agents', 'skills'] },
  { id: 'cursor', name: 'Cursor', parts: ['.cursor', 'skills'] },
  { id: 'copilot', name: 'GitHub Copilot', parts: ['.copilot', 'skills'] },
  { id: 'gemini', name: 'Gemini CLI', parts: ['.gemini', 'skills'] },
  { id: 'codex', name: 'Codex CLI', parts: ['.codex', 'skills'] }
];

function isDir(p) { try { return fs.statSync(p).isDirectory(); } catch (e) { return false; } }

// 中央库位置：优先读 data.js 里的 skillHub.root，读不到就用默认
function getHubRoot() {
  var dflt = 'D:\\DevTools\\Skills';
  // 1. 用户在界面上选过的位置（skillhub.json，由「扫描 skill 库」写入）
  try {
    var cfg = JSON.parse(fs.readFileSync(path.join(dataDir(), 'skillhub.json'), 'utf8'));
    if (cfg && cfg.root) return String(cfg.root).replace(/[\\/]+$/, '');
  } catch (e) {}
  // 2. data.js 里的初始配置
  try {
    var w = {};
    new Function('window', fs.readFileSync(dataFile(), 'utf8'))(w);
    var h = (w.WB_DATA || {}).skillHub;
    if (h && h.root) return String(h.root).replace(/[\\/]+$/, '');
  } catch (e) {}
  return dflt;
}

// 界面上点「扫描 skill 库」：选文件夹 → 记住 → 用新位置重扫
ipcMain.handle('hub-pick', async function () {
  var win = BrowserWindow.getFocusedWindow() || BrowserWindow.getAllWindows()[0];
  var res = await dialog.showOpenDialog(win, {
    title: '选择 Skill 库文件夹（里面每个子文件夹放一个 skill）',
    properties: ['openDirectory']
  });
  if (res.canceled || !res.filePaths || !res.filePaths.length) return { ok: false, canceled: true };

  var dir = res.filePaths[0];
  // 万一直接点进了某个 skill 里面，就自动退回它的上一级
  if (fs.existsSync(path.join(dir, 'SKILL.md'))) dir = path.dirname(dir);

  var names = listSkillDirs(dir);
  if (!names.length) {
    return { ok: false, error: '这个文件夹下没找到 skill（每个 skill 的子文件夹里要有 SKILL.md）' };
  }
  try {
    fs.writeFileSync(path.join(dataDir(), 'skillhub.json'), JSON.stringify({ root: dir }, null, 2), 'utf8');
  } catch (e) {
    return { ok: false, error: '记不住这个位置：' + (e.message || e.code) };
  }
  return { ok: true, root: dir, count: names.length };
});

// 一个目录占多大（只算文件，最多看 6 层，防止钻太深）
function dirSize(dir) {
  var total = 0;
  function walk(d, depth) {
    if (depth > 6) return;
    var ents;
    try { ents = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    ents.forEach(function (ent) {
      var p = path.join(d, ent.name);
      if (ent.isDirectory()) { walk(p, depth + 1); return; }
      try { total += fs.statSync(p).size; } catch (e) {}
    });
  }
  walk(dir, 0);
  return total;
}

// 列出某个目录下「带 SKILL.md 的子文件夹」——这就是一个 skill 的判定标准
function listSkillDirs(dir) {
  var out = [];
  if (!isDir(dir)) return out;
  try {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(function (ent) {
      var p = path.join(dir, ent.name);
      if (!isDir(p)) return;                                  // junction 也走这条，statSync 会跟过去
      if (ent.name.charAt(0) === '_') return;
      if (!fs.existsSync(path.join(p, 'SKILL.md'))) return;
      out.push(ent.name);
    });
  } catch (e) {}
  return out;
}

// 一个 skill 的轻量信息：只读 SKILL.md 前 4KB，够显示名字 / 版本 / 一句话介绍
// 路径归一：反斜杠转正斜杠、去掉结尾斜杠、转小写（Windows 用）
function normLowerPath(p) {
  return String(p || '').replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();
}

function skillBrief(dirPath) {
  var o = { dir: path.basename(dirPath), name: path.basename(dirPath), version: '', desc: '', path: dirPath,
    size: dirSize(dirPath), isLink: false, realPath: dirPath };
  try { o.isLink = fs.lstatSync(dirPath).isSymbolicLink(); } catch (e) {}
  try { o.realPath = path.resolve(fs.realpathSync(dirPath)); } catch (e) { o.realPath = dirPath; }
  try {
    var head = fs.readFileSync(path.join(dirPath, 'SKILL.md'), 'utf8').slice(0, 4000);
    var fm = frontMatter(head);
    if (fm.display_name) o.name = String(fm.display_name);
    else if (fm.name) o.name = String(fm.name);
    o.version = String(fm.version || '');
    if (!o.version) {
      var mv = head.match(/\n\s+version:\s*"?([0-9][^"\s]*)"?/);
      if (mv) o.version = mv[1];
    }
    o.desc = pickDesc(head, fm);
  } catch (e) {}
  return o;
}

// 深入读一篇 skill：整篇 SKILL.md 按标题切段，按标题关键词挑出要害段落。
// 只做原文摘录 —— 不翻译、不改写、不总结，前端显示的全是作者自己写的话。
function skillDoc(dirPath) {
  var out = { ok:false, path:String(dirPath||''), sections:[], quick:[], full:'', reason:'' };
  var raw = '';
  try {
    var p = path.resolve(String(dirPath||''));
    if (!isDir(p)) { out.reason='目录不存在'; return out; }
    var md = path.join(p, 'SKILL.md');
    if (!fs.existsSync(md)) { out.reason='这个目录里没有 SKILL.md'; return out; }
    raw = fs.readFileSync(md, 'utf8');
    if (raw.length > 200000) raw = raw.slice(0, 200000); // 超长文档只取前 20 万字符
  } catch (e) { out.reason=String((e&&e.message)||e); return out; }

  // 去掉开头的 --- frontmatter ---，正文才是要读的
  var body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  out.full = body;

  // 按 Markdown 标题切段（# 到 ####）
  var lines = body.split(/\r?\n/);
  var sections = [], cur = null;
  lines.forEach(function (line) {
    var m = line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
    if (m) {
      if (cur) sections.push(cur);
      cur = { level:m[1].length, title:m[2].trim(), lines:[] };
    } else if (cur) cur.lines.push(line);
  });
  if (cur) sections.push(cur);
  // 段正文 = 本级文字 + 紧跟在后面的更深子标题的内容（很多 skill 的正文都写在子标题下）
  var texts = sections.map(function (s, idx) {
    var parts = [s.lines.join('\n').trim()];
    var j = idx + 1;
    while (j < sections.length && sections[j].level > s.level) {
      parts.push(new Array(sections[j].level + 1).join('#') + ' ' + sections[j].title + '\n' +
        sections[j].lines.join('\n').trim());
      j++;
    }
    return parts.filter(function (x) { return !!x; }).join('\n\n').slice(0, 8000);
  });
  out.sections = sections.map(function (s, i) {
    return { level:s.level, title:s.title, text:texts[i] };
  });

  // 只认标题里的关键词；一段只归一类，最多挑 6 段
  var rules = [
    { key:'when', re:/when to (use|apply)|when should|when (is|are) it|use this skill|什么时候|何时|适用场景|use case/i },
    { key:'how', re:/^how to|^usage|^quick ?start|^getting started|basic usage|^workflow|怎么用|如何使用|使用方法|快速开始|基本用法|工作流/i },
    { key:'example', re:/example|sample|示例|例子/i },
    { key:'note', re:/^important|^note|^caveat|^caution|^best practice|^tips?|limitation|注意|重要|常见错误|限制/i }
  ];
  var picked = [];
  rules.forEach(function (rule) {
    sections.forEach(function (s, i) {
      if (picked.length >= 6) return;
      if (!rule.re.test(s.title)) return;
      if (!texts[i]) return;                                   // 原文就是空标题，跳过
      if (picked.some(function (x) { return x.title === s.title; })) return;
      picked.push({ kind:rule.key, title:s.title, text:texts[i] });
    });
  });
  out.quick = picked;
  out.ok = true;
  return out;
}

ipcMain.handle('skill-detail', function (evt, dirPath) { return skillDoc(dirPath); });

// 一次拿全：中央库有什么、各 AI 装了什么、两边对上号
ipcMain.handle('skills-overview', function () {
  var hubRoot = getHubRoot();

  var agents = AGENT_DIRS.map(function (a) {
    var parent = path.join(homeDir(), a.parts[0]);
    var d = path.join(homeDir(), a.parts[0], a.parts[1]);
    var names = listSkillDirs(d);
    var skills = names.map(function (n) { return skillBrief(path.join(d, n)); });
    return { id: a.id, name: a.name, dir: d, exists: isDir(d),
      parentExists: isDir(parent), count: names.length, skills: skills };
  });

  // 按「真实文件夹」归并：同一个文件夹被几个 AI 引用，就挂几个标签（一张卡）
  var installed = {};      // 真实路径（规范化）→ [aiId...]
  var installedByName = {}; // 目录名 → [aiId...]，只给老结构兜底用
  var byPath = {};         // 条目路径（规范化）→ 它实际指向的真实路径（规范化）
  agents.forEach(function (a) {
    a.skills.forEach(function (s) {
      var key = normLowerPath(s.realPath || s.path);
      byPath[normLowerPath(s.path)] = key;
      if (!installed[key]) installed[key] = [];
      if (installed[key].indexOf(a.id) < 0) installed[key].push(a.id);
      if (s.isLink) {
        if (!installedByName[s.dir]) installedByName[s.dir] = [];
        if (installedByName[s.dir].indexOf(a.id) < 0) installedByName[s.dir].push(a.id);
      }
    });
  });

  var hub = [];
  var hubExists = isDir(hubRoot);
  if (hubExists) {
    try {
      fs.readdirSync(hubRoot, { withFileTypes: true }).forEach(function (ent) {
        if (ent.name.charAt(0) === '_') return;             // _sources 这类放原始仓库的，跳过
        var p = path.join(hubRoot, ent.name);
        if (!isDir(p)) return;
        var md = path.join(p, 'SKILL.md');
        if (!fs.existsSync(md)) return;
        var head = '';
        try { head = fs.readFileSync(md, 'utf8').slice(0, 8000); } catch (e) {}
        var fm = frontMatter(head);
        var ver = String(fm.version || '');
        if (!ver) {                                            // 第三方的版本常写在嵌套的 metadata 里
          var mv = head.match(/\n\s+version:\s*"?([0-9][^"\s]*)"?/);
          if (mv) ver = mv[1];
        }
        hub.push({
          name: ent.name,
          path: p,
          size: dirSize(p),
          version: ver,
          desc: pickDesc(head, fm)
        });
      });
    } catch (e) {}
  }

  hub.forEach(function (it) { it.linked = installed[it.name] || []; });
  hub.sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });

  return {
    ok: true,
    hubRoot: hubRoot,
    hubExists: hubExists,
    agents: agents.map(function (a) {
      return { id: a.id, name: a.name, dir: a.dir, exists: a.exists,
        parentExists: a.parentExists, count: a.count, skills: a.skills };
    }),
    hub: hub,
    installed: installed,
    installedByName: installedByName,
    byPath: byPath,
    park: parkList()
  };
});

// 在资源管理器里打开某个 skill 的目录（只放行中央库和撤销区里的路径）
ipcMain.handle('hub-open', function (evt, p) {
  var target = String(p || '');
  var norm = target.replace(/\\/g, '/').replace(/\/+$/, '');
  var okRoot = [getHubRoot(), parkRoot()].some(function (r) {
    var root = String(r || '').replace(/\\/g, '/').replace(/\/+$/, '');
    return root && norm.indexOf(root + '/') === 0;
  });
  if (!okRoot) return { ok: false, error: '只允许打开中央库或撤销区里的目录' };
  try {
    shell.openPath(target);
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
});

// 扫描结果里点路径：在资源管理器中定位该文件/文件夹（只打开、只定位，不删除任何东西）
ipcMain.handle('scan-reveal', function (evt, p) {
  var target = String(p || '');
  if (!target) return { ok: false, error: '路径为空' };
  try {
    if (fs.existsSync(target)) { shell.showItemInFolder(target); return { ok: true }; }
    var dir = path.dirname(target);
    if (fs.existsSync(dir)) { shell.openPath(dir); return { ok: true }; }
    return { ok: false, error: '路径不存在' };
  } catch (e) { return { ok: false, error: e.message }; }
});

/* ================= 挂载 / 撤销 =================
   底线（优先级高于任何功能）：
   1. 只建链接、只删链接，实体目录一个字不碰
   2. 删之前必须确认那个路径「本身是链接」且指向中央库，否则一律拒绝
   3. 那个位置已有真实目录（不是链接）时，绝不覆盖、绝不删除
   ============================================== */

function agentById(id) {
  var hit = null;
  AGENT_DIRS.forEach(function (a) { if (a.id === id) hit = a; });
  return hit;
}

// 中央库里某个 skill 的真实路径；名字不合法或没有 SKILL.md 就拿不到
function hubSkillDir(name) {
  var nm = String(name || '');
  if (!nm || /[\\/:*?"<>|]/.test(nm) || nm === '.' || nm === '..') return '';
  var p = path.join(getHubRoot(), nm);
  try { if (!fs.statSync(p).isDirectory()) return ''; } catch (e) { return ''; }
  if (!fs.existsSync(path.join(p, 'SKILL.md'))) return '';
  return p;
}

// 那个位置现在是什么：none 空 / ours 我们建的链接 / other 别的东西（绝不动）
function linkState(linkPath, target) {
  var st;
  try { st = fs.lstatSync(linkPath); } catch (e) { return 'none'; }
  if (!st.isSymbolicLink()) return 'other';
  try {
    var real = path.resolve(fs.realpathSync(linkPath));
    var want = path.resolve(fs.realpathSync(target));
    return real.toLowerCase() === want.toLowerCase() ? 'ours' : 'other';
  } catch (e) { return 'other'; }
}

ipcMain.handle('hub-link', function (evt, name, agentIds) {
  var src = hubSkillDir(name);
  if (!src) return { ok: false, done: [], skipped: [], errors: ['中央库里没有这个 skill'] };

  var done = [], skipped = [], errors = [];
  (Array.isArray(agentIds) ? agentIds : []).forEach(function (id) {
    var a = agentById(id);
    if (!a) { errors.push('不认识的 AI：' + id); return; }
    var parent = path.join(homeDir(), a.parts[0]);
    var dir = path.join(parent, a.parts[1]);
    if (!isDir(parent)) { skipped.push(a.name + '：这台机器上没装'); return; }
    if (!isDir(dir)) {
      try { fs.mkdirSync(dir, { recursive: true }); }
      catch (e) { errors.push(a.name + '：建不了目录（' + e.code + '）'); return; }
    }
    var link = path.join(dir, name);
    var st = linkState(link, src);
    if (st === 'ours') { skipped.push(a.name + '：已经挂着了'); return; }
    if (st === 'other') { errors.push(a.name + '：那里已有一个同名但不是我建的目录，没有动它'); return; }
    try {
      fs.symlinkSync(src, link, 'junction');       // junction：不需要管理员权限
      done.push(id);
    } catch (e) { errors.push(a.name + '：建链接失败（' + (e.code || e.message) + '）'); }
  });
  return { ok: errors.length === 0, done: done, skipped: skipped, errors: errors, error: errors.join('；') };
});

ipcMain.handle('hub-unlink', function (evt, name, agentIds) {
  var src = hubSkillDir(name);
  if (!src) return { ok: false, done: [], skipped: [], errors: ['中央库里没有这个 skill'] };

  var done = [], skipped = [], errors = [];
  (Array.isArray(agentIds) ? agentIds : []).forEach(function (id) {
    var a = agentById(id);
    if (!a) { errors.push('不认识的 AI：' + id); return; }
    var link = path.join(homeDir(), a.parts[0], a.parts[1], name);
    var st = linkState(link, src);
    if (st === 'none') { skipped.push(a.name + '：本来就没挂'); return; }
    if (st === 'other') { errors.push(a.name + '：那个位置不是指向中央库的链接，拒绝删除'); return; }
    try {
      // 到这里已确认是链接，删的只是链接本身
      try { fs.unlinkSync(link); } catch (e) { fs.rmdirSync(link); }
      done.push(id);
    } catch (e) { errors.push(a.name + '：撤不掉（' + (e.code || e.message) + '）'); }
  });
  return { ok: errors.length === 0, done: done, skipped: skipped, errors: errors, error: errors.join('；') };
});

/* 点已挂载卡片上的 AI 标签 = 从那个 AI 取消挂载
   1. 传送门（junction）：只删链接，仍然要求指向中央库
   2. 客户端装的实体目录：整份挪到 D 盘「已撤销的Skill」，不是真删除，随时能挪回去
   3. 路径只认 AGENT_DIRS 里列出的目录 + 一层合法目录名，不碰别的文件夹 */
function parkRoot() { return path.join(__dirname, '..', '已移除Skill'); }
function countFilesIn(p) {
  var n = 0;
  (function walk(d) {
    fs.readdirSync(d, { withFileTypes: true }).forEach(function (e) {
      var q = path.join(d, e.name);
      if (e.isDirectory()) walk(q); else n++;
    });
  })(p);
  return n;
}

// 撤销区里现在有哪些：已撤销的Skill\<AI 的 id>\<名字>
function parkList() {
  var root = parkRoot();
  var out = [];
  if (!isDir(root)) return out;
  AGENT_DIRS.forEach(function (a) {
    var d = path.join(root, a.id);
    if (!isDir(d)) return;
    var names = [];
    try {
      names = fs.readdirSync(d, { withFileTypes: true })
        .filter(function (e) { return e.isDirectory(); })
        .map(function (e) { return e.name; });
    } catch (e) { return; }
    names.forEach(function (n) {
      var p = path.join(d, n);
      var ver = '', desc = '';
      try {
        var head = fs.readFileSync(path.join(p, 'SKILL.md'), 'utf8').slice(0, 8000);
        var fm = frontMatter(head);
        ver = String(fm.version || '');
        if (!ver) {
          var mv = head.match(/\n\s+version:\s*"?([0-9][^"\s]*)"?/);
          if (mv) ver = mv[1];
        }
        desc = pickDesc(head, fm);
      } catch (e) {}
      out.push({
        ai: a.id,
        aiName: a.name,
        name: n,
        path: p,
        size: dirSize(p),
        version: ver,
        desc: desc,
        files: countFilesIn(p),
        hasMd: fs.existsSync(path.join(p, 'SKILL.md'))
      });
    });
  });
  return out;
}
/* 已知的 skill 存放目录（除了 AGENT_DIRS，再加几个这台机器上实际存在的） */
var EXTRA_SKILL_DIRS = [
  { name: 'Gemini CLI', parts: ['.gemini', 'config', 'skills'] },
  { name: 'CodeBuddy', parts: ['.codebuddy', 'skills'] }
];
function skillDirsAll() {
  var out = AGENT_DIRS.map(function (a) {
    return { ai: a.id, aiName: a.name, dir: path.join(homeDir(), a.parts[0], a.parts[1]) };
  });
  EXTRA_SKILL_DIRS.forEach(function (x) {
    out.push({ ai: 'extra:' + x.name, aiName: x.name, dir: path.join.apply(path, [homeDir()].concat(x.parts)) });
  });
  return out;
}
// 有哪些链接（跨 AI）实际指向这个目录
function linksPointingTo(target) {
  var want = normLowerPath(target);
  var out = [];
  skillDirsAll().forEach(function (d) {
    var ents = [];
    try { ents = fs.readdirSync(d.dir, { withFileTypes: true }); } catch (e) { return; }
    ents.forEach(function (en) {
      var p = path.join(d.dir, en.name);
      var st;
      try { st = fs.lstatSync(p); } catch (e) { return; }
      if (!st.isSymbolicLink()) return;
      var real;
      try { real = path.resolve(fs.realpathSync(p)); } catch (e) { return; }
      if (normLowerPath(real) === want) {
        out.push({ ai: d.ai, aiName: d.aiName, name: en.name, path: p });
      }
    });
  });
  return out;
}

/* 撤销时记下「谁引用过它」，恢复时按这份记录把快捷方式重建回来 */
function parkMetaPath() { return path.join(parkRoot(), '_probe-meta.json'); }
function parkMetaRead() {
  try { return JSON.parse(fs.readFileSync(parkMetaPath(), 'utf8')) || {}; } catch (e) { return {}; }
}
function parkMetaWrite(o) {
  try {
    fs.mkdirSync(parkRoot(), { recursive: true });
    var p = parkMetaPath();
    if (!o || !Object.keys(o).length) {
      try { if (fs.existsSync(p)) fs.unlinkSync(p); } catch (e2) {}
      return;
    }
    fs.writeFileSync(p, JSON.stringify(o, null, 2), 'utf8');
  } catch (e) {}
}
function parkKey(ai, name) { return ai + '/' + name; }

/* 撤掉一份实体：搬进「已移除Skill」，指向它的快捷方式一起清掉，并记下来供恢复时重建。
   注：Orca 这种「装一份、别的 AI 只放链接」的情况，撤一次 = 所有引用它的 AI 一起没。 */
function unmountEntity(ownerId, nm, force, skipPath) {
  var a = agentById(ownerId);
  if (!a) return { ok: false, error: '不认识的 AI：' + ownerId };
  var target = path.join(homeDir(), a.parts[0], a.parts[1], nm);
  var st;
  try { st = fs.lstatSync(target); } catch (e) { return { ok: false, error: '那个位置已经不在了' }; }
  if (st.isDirectory() === false) return { ok: false, error: '那里不是文件夹，拒绝操作' };

  var allRefs = linksPointingTo(target);
  var otherRefs = allRefs.filter(function (r) {
    return !skipPath || normLowerPath(r.path) !== normLowerPath(skipPath);
  });
  if (otherRefs.length && !force) {
    return {
      ok: false,
      needConfirm: true,
      refs: otherRefs.map(function (r) { return { ai: r.ai, aiName: r.aiName, name: r.name, path: r.path }; }),
      error: '这份还被 ' + otherRefs.map(function (r) { return r.aiName; }).join('、') + ' 用快捷方式引用'
    };
  }

  var meta = parkMetaRead();
  var mkey = parkKey(ownerId, nm);
  var linksAll = ((meta[mkey] && meta[mkey].links) || []).slice();
  allRefs.forEach(function (r) {
    var dup = linksAll.some(function (x) { return normLowerPath(x.path) === normLowerPath(r.path); });
    if (!dup) linksAll.push({ ai: r.ai, aiName: r.aiName, name: r.name, path: r.path });
  });

  var dstRoot = path.join(parkRoot(), ownerId);
  var dst = path.join(dstRoot, nm);
  if (fs.existsSync(dst)) return { ok: false, error: '撤销区里已经有同名的一份，没动它' };
  try {
    fs.mkdirSync(dstRoot, { recursive: true });
    fs.cpSync(target, dst, { recursive: true, errorOnExist: true });
    if (!fs.existsSync(path.join(dst, 'SKILL.md'))) throw new Error('复制后没找到 SKILL.md');
    if (countFilesIn(target) !== countFilesIn(dst)) throw new Error('复制后文件数对不上');
    fs.rmSync(target, { recursive: true });
    var removedRefs = [];
    allRefs.forEach(function (r) {
      try {
        try { fs.unlinkSync(r.path); } catch (e2) { fs.rmdirSync(r.path); }
        removedRefs.push(r.aiName + ' / ' + r.name);
      } catch (e3) {}
    });
    meta[mkey] = { ai: ownerId, name: nm, links: linksAll };
    parkMetaWrite(meta);
    return { ok: true, mode: 'moved', to: dst, removedRefs: removedRefs, owner: a.name };
  } catch (e) {
    try { if (fs.existsSync(dst)) fs.rmSync(dst, { recursive: true, force: true }); } catch (_) {}
    return { ok: false, error: '挪走失败（' + (e.message || e.code || '未知') + '），原目录没动' };
  }
}

ipcMain.handle('skill-unmount', function (evt, ai, dir, force) {
  var a = agentById(ai);
  if (!a) return { ok: false, error: '不认识的 AI：' + ai };
  var nm = String(dir || '');
  if (!nm || /[\\/:*?"<>|]/.test(nm) || nm === '.' || nm === '..') {
    return { ok: false, error: '目录名不合法，没动任何文件' };
  }
  var target = path.join(homeDir(), a.parts[0], a.parts[1], nm);
  var st;
  try { st = fs.lstatSync(target); }
  catch (e) { return { ok: false, error: '那个位置已经不在了' }; }

  // 链接：指向中央库的 = 传送门，只删这条；指向别的 AI 的实体 = 整份撤掉
  if (st.isSymbolicLink()) {
    var real;
    try { real = path.resolve(fs.realpathSync(target)); }
    catch (e) { return { ok: false, error: '这个链接读不出来（目标可能已经不在了），没动它' }; }
    if (normLowerPath(real).indexOf(normLowerPath(getHubRoot()) + '/') === 0) {
      try {
        try { fs.unlinkSync(target); } catch (e) { fs.rmdirSync(target); }
        return { ok: true, mode: 'link', keepAt: getHubRoot() };
      } catch (e) { return { ok: false, error: '撤不掉（' + (e.code || e.message) + '）' }; }
    }
    var ownerId = '';
    skillDirsAll().forEach(function (d) {
      if (ownerId) return;
      if (agentById(d.ai) && normLowerPath(real).indexOf(normLowerPath(d.dir) + '/') === 0) ownerId = d.ai;
    });
    if (!ownerId) return { ok: false, error: '这个链接指向的地方不认识，拒绝删除' };
    return unmountEntity(ownerId, path.basename(real), force, target);
  }

  return unmountEntity(a.id, nm, force, '');
});

/* 从撤销区搬回那个 AI 的目录：先复制、核对，再删撤销区那份；任何一步失败都保留撤销区 */
ipcMain.handle('park-restore', function (evt, ai, name) {
  var a = agentById(ai);
  if (!a) return { ok: false, error: '不认识的 AI：' + ai };
  var nm = String(name || '');
  if (!nm || /[\\/:*?"<>|]/.test(nm) || nm === '.' || nm === '..') {
    return { ok: false, error: '目录名不合法，没动任何文件' };
  }
  var src = path.join(parkRoot(), a.id, nm);
  if (!isDir(src)) return { ok: false, error: '撤销区里没有这个文件夹' };

  var dir = path.join(homeDir(), a.parts[0], a.parts[1]);
  var dst = path.join(dir, nm);
  if (fs.existsSync(dst)) return { ok: false, error: a.name + ' 的目录里已经有同名的一份，没动它' };

  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.cpSync(src, dst, { recursive: true, errorOnExist: true });
    if (!fs.existsSync(path.join(dst, 'SKILL.md'))) throw new Error('复制后没找到 SKILL.md');
    if (countFilesIn(src) !== countFilesIn(dst)) throw new Error('复制后文件数对不上');
    fs.rmSync(src, { recursive: true });
    try {
      var pr = path.join(parkRoot(), a.id);
      if (!fs.readdirSync(pr).length) fs.rmdirSync(pr);
    } catch (e2) {}
    // 撤销时记下的快捷方式，按原样挂回去（同一份被几个 AI 用过，就挂回几个）
    var meta = parkMetaRead();
    var mkey = parkKey(a.id, nm);
    var links = (meta[mkey] && meta[mkey].links) || [];
    var relinked = [];
    links.forEach(function (L) {
      var lp = String((L && L.path) || '');
      if (!lp) return;
      if (fs.existsSync(lp)) return;                     // 那个位置已经有东西，不动
      try {
        fs.mkdirSync(path.dirname(lp), { recursive: true });
        fs.symlinkSync(dst, lp, 'junction');
        relinked.push((L.aiName || L.ai || '') + ' / ' + (L.name || ''));
      } catch (e3) {}
    });
    if (meta[mkey]) { delete meta[mkey]; parkMetaWrite(meta); }
    return { ok: true, to: dst, relinked: relinked };
  } catch (e) {
    try { if (fs.existsSync(dst)) fs.rmSync(dst, { recursive: true, force: true }); } catch (_) {}
    return { ok: false, error: '恢复失败（' + (e.message || e.code || '未知') + '），撤销区那份没动' };
  }
});

/* ================= 三期：从 GitHub 拉 skill 进库 ================= */

// git 可执行文件：先认本机固定的两个位置，再退回 PATH
function gitExe() {
  var cands = ['D:\\DevTools\\Git\\cmd\\git.exe', 'C:\\Program Files\\Git\\cmd\\git.exe'];
  for (var i = 0; i < cands.length; i++) { try { if (fs.statSync(cands[i]).isFile()) return cands[i]; } catch (e) {} }
  return 'git';
}

function runCmd(cmd, args, opts) {
  return new Promise(function (resolve) {
    var o = Object.assign({ windowsHide: true, timeout: 240000, maxBuffer: 8 * 1024 * 1024 }, opts || {});
    execFile(cmd, args, o, function (err, stdout, stderr) {
      resolve({
        ok: !err,
        out: String(stdout || ''),
        err: String(stderr || '').trim() || (err ? (err.message || '') : '')
      });
    });
  });
}

// 从仓库地址里取出仓库名，当作 _sources 下的文件夹名
function repoNameFromUrl(u) {
  var s = String(u || '').trim().replace(/\.git$/i, '').replace(/[\/\\]+$/, '');
  var m = s.match(/([^\/\\]+)$/);
  return m ? m[1].replace(/[^A-Za-z0-9._-]/g, '') : '';
}

// 在一个仓库里找「带 SKILL.md 的目录」，最多往下钻 3 层
function findSkillDirsDeep(root, maxDepth) {
  var out = [];
  function walk(d, depth) {
    if (depth > maxDepth) return;
    var ents = [];
    try { ents = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
    ents.forEach(function (ent) {
      if (!ent.isDirectory()) return;
      if (ent.name === '.git' || ent.name === 'node_modules' || ent.name.charAt(0) === '.') return;
      var p = path.join(d, ent.name);
      if (fs.existsSync(path.join(p, 'SKILL.md'))) { out.push(p); return; }  // 是 skill 就不往里钻了
      walk(p, depth + 1);
    });
  }
  walk(root, 1);
  return out;
}

function readSkillMeta(dir) {
  var head = '';
  try { head = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8').slice(0, 8000); } catch (e) {}
  var fm = frontMatter(head);
  var ver = String(fm.version || '');
  if (!ver) { var mv = head.match(/\n\s+version:\s*"?([0-9][^"\s]*)"?/); if (mv) ver = mv[1]; }
  return {
    version: ver,
    desc: pickDesc(head, fm)
  };
}

ipcMain.handle('hub-clone', async function (evt, url) {
  var u = String(url || '').trim();
  if (!/^https?:\/\/[^\s]+$/i.test(u)) return { ok: false, error: '请贴 https 开头的仓库地址' };
  var repo = repoNameFromUrl(u);
  if (!repo) return { ok: false, error: '这个地址里认不出仓库名' };

  var hubRoot = getHubRoot();
  if (!isDir(hubRoot)) return { ok: false, error: '中央库目录不存在：' + hubRoot };
  var srcRoot = path.join(hubRoot, '_sources');
  try { fs.mkdirSync(srcRoot, { recursive: true }); } catch (e) { return { ok: false, error: '建不了 _sources 目录：' + e.message }; }

  var dest = path.join(srcRoot, repo);
  var note = '';
  var git = gitExe();

  if (isDir(dest)) {
    // 已经有这份仓库了：尝试原地更新，更新不了就用现有的
    var pull = await runCmd(git, ['-C', dest, 'pull', '--ff-only'], { timeout: 120000 });
    note = pull.ok ? '这份仓库之前就在 _sources 里，已帮你更新到最新' : '这份仓库之前就在 _sources 里，更新失败（用现有内容）';
  } else {
    var r = await runCmd(git, ['clone', '--depth', '1', u, dest]);
    if (!r.ok) return { ok: false, error: '拉取失败：' + (r.err || '未知原因').slice(0, 300) };
  }

  var dirs = findSkillDirsDeep(dest, 3);
  var items = dirs.map(function (p) {
    var meta = readSkillMeta(p);
    var nm = path.basename(p);
    return {
      name: nm,
      src: p,
      rel: path.relative(dest, p).replace(/\\/g, '/'),
      size: dirSize(p),
      version: meta.version,
      desc: meta.desc,
      exists: isDir(path.join(getHubRoot(), nm))       // 库里已经有同名的，标出来
    };
  });
  return { ok: true, repo: repo, dir: dest, note: note, items: items };
});

// 把 _sources 里挑中的 skill 复制进中央库（只复制，不动源仓库）
ipcMain.handle('hub-import', function (evt, srcPath, name) {
  var hubRoot = getHubRoot();
  var srcRoot = path.join(hubRoot, '_sources');
  var src = String(srcPath || '');
  var nm = String(name || '');
  if (!nm || /[\\/:*?"<>|]/.test(nm) || nm === '.' || nm === '..') return { ok: false, error: '名字不合法' };

  var normSrc = path.resolve(src).toLowerCase();
  var normRoot = path.resolve(srcRoot).toLowerCase();
  if (normSrc.indexOf(normRoot + path.sep) !== 0) return { ok: false, error: '只能从 _sources 里导入' };
  if (!fs.existsSync(path.join(src, 'SKILL.md'))) return { ok: false, error: '这个目录里没有 SKILL.md' };

  var dest = path.join(hubRoot, nm);
  if (fs.existsSync(dest)) return { ok: false, error: '库里已经有同名 skill：' + nm };
  try {
    fs.cpSync(src, dest, { recursive: true });
  } catch (e) { return { ok: false, error: '复制失败：' + (e.message || e.code) }; }
  return { ok: true, name: nm, path: dest };
});

// ---- IPC：给主表里的软件补真图标（只在界面用，不写回 data.js） ----
function firstExe(dir) {
  try {
    var st = fs.statSync(dir);
    if (st.isFile()) return /\.exe$/i.test(dir) ? dir : '';
    var files = fs.readdirSync(dir).filter(function (f) {
      return /\.exe$/i.test(f) && !/unins|setup|update|crash|helper/i.test(f);
    });
    if (files.length) return path.join(dir, files[0]);
  } catch (e) {}
  return '';
}

// ---- 注册表给的图标路径可能指向不存在的 exe，这时去安装目录里找真正的程序 ----
// 先看本层，再看一层子目录（有的安装器把 exe 放进 _ 这类子目录），取体积最大的那个
function findMainExe(dir) {
  if (!dir) return '';
  var skip = /unins|setup|update|crash|helper/i;
  var cands = [];
  function collect(base) {
    var names;
    try { names = fs.readdirSync(base).slice(0, 300); } catch (e) { return; }
    names.forEach(function (f) {
      if (!/\.exe$/i.test(f) || skip.test(f)) return;
      cands.push(path.join(base, f));
    });
  }
  try {
    if (fs.statSync(dir).isFile()) return /\.exe$/i.test(dir) ? dir : '';
  } catch (e) { return ''; }
  collect(dir);
  var subs = [];
  try { subs = fs.readdirSync(dir).slice(0, 40); } catch (e) {}
  subs.forEach(function (f) {
    var p = path.join(dir, f);
    try { if (fs.statSync(p).isDirectory()) collect(p); } catch (e) {}
  });
  if (!cands.length) return '';
  cands.sort(function (a, b) {
    var sa = 0, sb = 0;
    try { sa = fs.statSync(a).size; } catch (e) {}
    try { sb = fs.statSync(b).size; } catch (e) {}
    return sb - sa;
  });
  return cands[0];
}

// 决定「点打开」用哪个路径：注册表图标路径真存在就用它，否则去安装目录里找
function resolveOpenUrl(icon, dir) {
  if (icon) {
    try { if (fs.statSync(icon).isFile()) return icon; } catch (e) {}
  }
  return findMainExe(dir) || icon || dir;
}
ipcMain.handle('software-icons', function () {
  var file = dataFile();
  var text;
  try { text = fs.readFileSync(file, 'utf8'); }
  catch (e) { return { ok: false, map: {} }; }
  var map = {};
  try {
    var w = {};
    new Function('window', text)(w);
    var list = (w.WB_DATA || {}).software || [];
    list.forEach(function (s) {
      var b = s.basic || {};
      if (b.iconData) return;                                     // 已经存过图标了
      var open = (s.open && s.open.url) || '';
      var prog = (s.files && s.files.program) || '';
      var p = '';
      if (/^[a-zA-Z]:[\\/]/.test(open) && /\.(exe|ico|png)$/i.test(open) && fs.existsSync(open)) p = open;
      if (!p && /^[a-zA-Z]:[\\/]/.test(prog)) p = firstExe(prog);
      if (!p) return;
      var u = appIcon(p, path.dirname(p));
      if (u && s.id) map[s.id] = u;
    });
  } catch (e) { return { ok: false, map: {}, error: e.message }; }
  return { ok: true, map: map };
});

// ---- 后台管理删掉一条（软件、Skill 都走这里，从 data.js 里摘掉整条） ----
// 在指定数组里按 id 找这一条的起止位置（跳过字符串和注释）
function locateEntry(text, anchor, want) {
  var start = text.indexOf(anchor);
  if (start < 0) return null;

  // 扫顶层对象，找出每个软件条目的起止位置（跳过字符串和注释）
  var spans = [], depth = 0, objStart = -1, inStr = false, q = '', esc = false, lineC = false, blkC = false;
  for (var i = start + anchor.length; i < text.length; i++) {
    var ch = text[i], nx = text[i + 1];
    if (lineC) { if (ch === '\n') lineC = false; continue; }
    if (blkC) { if (ch === '*' && nx === '/') { blkC = false; i++; } continue; }
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === q) inStr = false;
      continue;
    }
    if (ch === '/' && nx === '/') { lineC = true; i++; continue; }
    if (ch === '/' && nx === '*') { blkC = true; i++; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = true; q = ch; continue; }
    if (depth === 0 && ch === ']') break;
    if (ch === '{') { if (depth === 0) objStart = i; depth++; continue; }
    if (ch === '}') {
      depth--;
      if (depth === 0 && objStart >= 0) { spans.push({ s: objStart, e: i }); objStart = -1; }
      continue;
    }
  }

  var target = null;
  for (var k = 0; k < spans.length; k++) {
    var body = text.slice(spans[k].s, spans[k].e + 1);
    var m = body.match(/(?:^|[\s{,])id\s*:\s*["']([^"']+)["']/);
    if (m && m[1] === want) { target = spans[k]; break; }
  }
  if (!target) return null;

  var from = target.s, to = target.e + 1;
  var j = to;
  while (j < text.length && /\s/.test(text[j])) j++;
  if (text[j] === ',') { to = j + 1; }
  else {                                    // 最后一条：把前面的逗号一起去掉
    var p = from - 1;
    while (p >= 0 && /\s/.test(text[p])) p--;
    if (text[p] === ',') from = p;
  }
  return { from: from, to: to };
}

function removeSoftwareById(id) {
  var want = String(id || '');
  if (!want) return { ok: false, error: '没给 id' };
  var file = dataFile();
  var text;
  try { text = fs.readFileSync(file, 'utf8'); }
  catch (e) { return { ok: false, error: '读不到 data.js' }; }

  // 先找软件，再找 Skill
  var pos = locateEntry(text, 'software: [', want) || locateEntry(text, 'skills: [', want);
  if (!pos) return { ok: false, error: '主表里没找到这一条' };

  var next = text.slice(0, pos.from) + text.slice(pos.to);
  try { new Function('window', next); }
  catch (e) { return { ok: false, error: '删除后语法检查失败，已放弃：' + e.message }; }

  try {
    fs.writeFileSync(file + '.bak', text, 'utf8');
    fs.writeFileSync(file, next, 'utf8');
  } catch (e) { return { ok: false, error: '写入失败：' + e.message }; }

  var after = readSoftwareList();
  return { ok: true, removed: want, left: after.ok ? (after.list.length + (after.skills || []).length) : -1 };
}

ipcMain.handle('remove-software', function (evt, id) { return removeSoftwareById(id); });

// ---- 把录入结果直接写进主表 data.js（前台读的就是这份） ----
function pad2(n) { return (n < 10 ? '0' : '') + n; }
function todayStr() {
  var d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}
function hashOf(s) {
  var h = 5381;
  for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
function slugOf(name) {
  var s = String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (s.length >= 2) return s;                       // 英文名直接用
  return 'sw-' + hashOf(String(name || ''));         // 中文名用短哈希，稳定且不重复
}
function fwd(p) { return String(p || '').replace(/\\/g, '/').replace(/^"+|"+$/g, ''); }

// 拼一条完整的软件条目（前台表格要求 11 栏字段都在，缺了会渲染报错）
function buildEntry(it) {
  var name = String(it.name || '').trim();
  var version = String(it.version || '').trim();
  var icon = fwd(it.icon || '');
  if (icon.indexOf(',') >= 0) icon = icon.slice(0, icon.indexOf(','));
  var dir = fwd(it.location || '');
  if (!dir && icon) { try { dir = fwd(path.dirname(icon)); } catch (e) { dir = ''; } }
  var openUrl = resolveOpenUrl(icon, dir);
  var d = todayStr();
  var short = version.split('.').slice(0, 3).join('.') || version;
  var isPlugin = it.kind === 'plugin';
  return {
    id: slugOf(name),
    tags: isPlugin ? ['插件', '连接器', 'MCP', '工具集成'] : ['exe安装包', '客户端', '图形界面', '双击打开'],
    basic: {
      icon: 'radar',
      iconData: it.iconData || '',        // 检测时抓到的真图标，存一份下次直接显示
      name: name,
      version: short,
      sub: isPlugin ? 'WorkBuddy 插件' : (dir ? path.basename(dir) : '（安装路径未记录）')
    },
    installDate: d,
    admin: {
      url: dir || '（未记录）',
      hint: isPlugin ? 'WorkBuddy 插件，装在下面这个文件夹里' : '本地软件，没有网页后台；点上面打开安装文件夹',
      pwdFile: '',
      pwdHint: ''
    },
    open: {
      url: openUrl || '（未记录）',
      hint: isPlugin ? '在 WorkBuddy 的插件/连接器面板里启用' : (openUrl ? '双击这个 exe 打开' : '从开始菜单里找它')
    },
    account: {
      masked: '未记录',
      real: '',
      hint: '需要登录的话，告诉我补上'
    },
    files: {
      program: dir || '（未记录）',
      data: openUrl || '（未记录）',
      size: ''
    },
    env: { primary: 0, items: [] },
    dev: { primary: 0, items: [] },
    code: { primary: 0, items: [] },
    maintain: {
      primary: 1,
      items: [{ name: '卸载', desc: '设置 → 应用 → 卸载，或控制面板里的卸载程序' }]
    },
    timeline: [{ title: d + ' 录入', desc: '由「检测新装软件」录入' }]
  };
}

// 把条目插进 data.js 的 software 数组开头；写完校验能解析，解析不了就还原
function appendToDataJs(picked) {
  var file = dataFile();
  var text;
  try { text = fs.readFileSync(file, 'utf8'); }
  catch (e) { return { ok: false, error: '读不到 data.js' }; }

  var anchor = 'software: [';
  var idx = text.indexOf(anchor);
  if (idx < 0) return { ok: false, error: 'data.js 里找不到 software 数组' };

  var added = [];
  picked.forEach(function (it) {
    var e = buildEntry(it);
    if (!e.basic.name) return;
    var safe = e.basic.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp('name:\\s*"' + safe + '"').test(text)) return;  // 已有，不重复加
    added.push(e);
  });
  if (!added.length) return { ok: true, added: 0 };

  var block = '\n' + added.map(function (e) {
    return JSON.stringify(e, null, 2)
      .replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, '$1:')
      .split('\n').map(function (l) { return '    ' + l; }).join('\n');
  }).join(', ') + ',';

  var next = text.slice(0, idx + anchor.length) + block + text.slice(idx + anchor.length);
  try { new Function(next); }                       // 语法自检
  catch (e) { return { ok: false, error: '写入后语法检查失败，已放弃：' + e.message }; }

  try { fs.writeFileSync(file, next, 'utf8'); }
  catch (e) { return { ok: false, error: 'data.js 写入失败：' + e.message }; }
  return { ok: true, added: added.length };
}

// ---- Skill 单独一条：写进 data.js 的 skills 数组（前台「新装skill」读这个） ----
function buildSkillEntry(it) {
  var name = String(it.name || '').trim();
  var desc = String(it.desc || '').trim();
  var flat = desc.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  var lead = (flat.split(/[。；;\n]/)[0] || '').slice(0, 44);
  var d = todayStr();
  return {
    id: String(it.id || slugOf(name)),
    icon: 'spark',
    name: name,
    version: String(it.version || '1.0.0'),
    badge: '已安装 · 已启用 · 现在就能用',
    badgeType: 'ok',
    lead: lead || '给 WorkBuddy 加的一项本领',
    meta: d + ' 装 · 应用市场',
    path: fwd(it.location),
    big: { title: '想用的话，跟我说一句', text: '帮我用一下「' + name + '」' },
    ways: [
      { k: '方式一 · 直接说需求', h: '它自己判断要不要上手', p: '碰到它擅长的事会自动启用，你不用记命令。' }
    ],
    help: {
      title: '它具体帮你干什么？',
      lines: [desc.slice(0, 180) || '看它文件夹里的 SKILL.md 说明。'],
      result: '省掉手工重复的步骤。'
    },
    foot: '记住一句：需要的时候直接说，它会自己上手。'
  };
}
function appendSkillToDataJs(picked) {
  if (!picked || !picked.length) return { ok: true, added: 0 };
  var file = dataFile();
  var text;
  try { text = fs.readFileSync(file, 'utf8'); }
  catch (e) { return { ok: false, error: '读不到 data.js' }; }

  var anchor = 'skills: [';
  var idx = text.indexOf(anchor);
  if (idx < 0) return { ok: false, error: 'data.js 里找不到 skills 数组' };

  var added = [];
  picked.forEach(function (it) {
    var e = buildSkillEntry(it);
    if (!e.name) return;
    if (text.indexOf('id: "' + e.id + '"') >= 0) return;      // 已有，不重复加
    if (new RegExp('name:\\s*"' + e.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"').test(text)) return;
    added.push(e);
  });
  if (!added.length) return { ok: true, added: 0 };

  var block = '\n' + added.map(function (e) {
    return JSON.stringify(e, null, 2)
      .replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, '$1:')
      .split('\n').map(function (l) { return '    ' + l; }).join('\n');
  }).join(', ') + ',';

  var next = text.slice(0, idx + anchor.length) + block + text.slice(idx + anchor.length);
  try { new Function(next); }
  catch (e) { return { ok: false, error: '写入后语法检查失败，已放弃：' + e.message }; }

  try { fs.writeFileSync(file, next, 'utf8'); }
  catch (e) { return { ok: false, error: 'data.js 写入失败：' + e.message }; }
  return { ok: true, added: added.length };
}

// ---- IPC：按用户勾选录入 ----
ipcMain.handle('record-software', function (evt, payload) {
  payload = payload || {};
  var picked = Array.isArray(payload.picked) ? payload.picked : [];
  var skipped = Array.isArray(payload.skipped) ? payload.skipped : [];

  // 1. 软件 / 插件写 software 数组，Skill 写 skills 数组 —— 写完前台就能看到
  var softPicked = picked.filter(function (x) { return x && x.kind !== 'skill'; });
  var skillPicked = picked.filter(function (x) { return x && x.kind === 'skill'; });
  var a1 = appendToDataJs(softPicked);
  var a2 = appendSkillToDataJs(skillPicked);
  var appended = {
    ok: a1.ok && a2.ok,
    added: (a1.added || 0) + (a2.added || 0),
    error: a1.error || a2.error || ''
  };

  // 2. 写主表失败才落到待归档清单兜底，避免"录了却看不到"
  var pendingCount = 0;
  if (!appended.ok && picked.length) {
    var pending = readJson(pendingFile(), []);
    if (!Array.isArray(pending)) pending = [];
    var now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    picked.forEach(function (it) {
      pending.push({
        name: it.name || '',
        version: it.version || '',
        location: it.location || '',
        found: now
      });
    });
    writeJson(pendingFile(), pending);
    pendingCount = pending.length;
  }

  // 3. 不再记任何「忽略名单」：没录的软件下次点检测还会被问，直到你录它为止
  // 4. 界面刷新由网页那边自己重载 data.js，这里不用管

  return {
    ok: appended.ok,
    added: appended.added || 0,
    error: appended.error || '',
    pendingCount: pendingCount,
    pendingFile: pendingFile()
  };
});

/* ============================================================
   后台保存直通：把后台改的分类/名词解释/扫描设置直接写进 data.js
   这样「后台改完 → 前台立刻变」，不用再导出复制
   ============================================================ */

// 把值序列化成 data.js 里的写法：首行接在字段名后，后续行缩进 2 格
function fieldText(v) {
  if (v === null || typeof v !== 'object') return String(v);
  return JSON.stringify(v, null, 2).split('\n').map(function (l, i) {
    return i === 0 ? l : '  ' + l;
  }).join('\n');
}

// 在 data.js 里找到某个顶层字段「值」的起止位置。
// 不能用「一直到下一个字段」的正则——字段之间夹着注释，会被一起吃掉。
// 做法：找到字段名后的第一个括号，然后按括号配对扫描（跳过字符串和注释）。
function findValueRange(text, field) {
  var key = '\n  ' + field + ':';
  var start = text.indexOf(key);
  if (start < 0) return null;
  var i = start + key.length;
  while (i < text.length && /\s/.test(text[i])) i++;
  var open = text[i];
  if (open !== '[' && open !== '{') {          // 数字、字符串这类简单值
    var j = i;
    while (j < text.length && text[j] !== ',' && text[j] !== '\n') j++;
    return { s: i, e: j };
  }
  var depth = 0, quote = null, esc = false, k = i;
  for (; k < text.length; k++) {
    var c = text[k];
    if (esc) { esc = false; continue; }
    if (quote) {
      if (c === '\\') { esc = true; continue; }
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
    if (c === '/' && text[k + 1] === '/') { while (k < text.length && text[k] !== '\n') k++; continue; }
    if (c === '/' && text[k + 1] === '*') { k += 2; while (k < text.length && !(text[k] === '*' && text[k + 1] === '/')) k++; k++; continue; }
    if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') { depth--; if (depth === 0) return { s: i, e: k + 1 }; }
  }
  return null;
}

// 替换 data.js 里某个顶层字段的值，值以外的逗号、注释原样不动
function replaceTopField(text, field, value) {
  var r = findValueRange(text, field);
  if (!r) return null;
  return text.slice(0, r.s) + fieldText(value) + text.slice(r.e);
}

ipcMain.handle('save-admin', function (evt, payload) {
  payload = payload || {};
  var file = dataFile();
  var text;
  try { text = fs.readFileSync(file, 'utf8'); }
  catch (e) { return { ok: false, error: '读不到 data.js' }; }

  var next = text;
  var changed = [];

  if (Array.isArray(payload.categories)) {
    var t1 = replaceTopField(next, 'categories', payload.categories);
    if (t1 === null) return { ok: false, error: 'data.js 里找不到 categories 字段' };
    next = t1; changed.push('分类标签');
  }
  if (payload.glossary && typeof payload.glossary === 'object') {
    var t2 = replaceTopField(next, 'glossary', payload.glossary);
    if (t2 === null) return { ok: false, error: 'data.js 里找不到 glossary 字段' };
    next = t2; changed.push('名词解释');
  }
  if (Array.isArray(payload.scanRules)) {
    var t3 = replaceTopField(next, 'scanRules', payload.scanRules);
    if (t3 === null) return { ok: false, error: 'data.js 里找不到 scanRules 字段' };
    next = t3; changed.push('扫描规则');
  }
  if (payload.skillNotes && typeof payload.skillNotes === 'object') {
    var t7 = replaceTopField(next, 'skillNotes', payload.skillNotes);
    if (t7 === null) return { ok: false, error: 'data.js 里找不到 skillNotes 字段' };
    next = t7; changed.push('Skill 说明');
  }
  if (payload.scanSettings && typeof payload.scanSettings === 'object') {
    var t4 = replaceTopField(next, 'scanSettings', payload.scanSettings);
    if (t4 === null) return { ok: false, error: 'data.js 里找不到 scanSettings 字段' };
    next = t4; changed.push('扫描设置');
  }
  if (typeof payload.glossaryRev === 'number') {
    var t5 = replaceTopField(next, 'glossaryRev', payload.glossaryRev);
    if (t5 !== null) next = t5;
  }
  if (typeof payload.scanRev === 'number') {
    var t6 = replaceTopField(next, 'scanRev', payload.scanRev);
    if (t6 !== null) next = t6;
  }

  if (next === text) return { ok: true, changed: [], note: '内容没有变化' };

  // 写之前先自检：语法不通过就放弃，绝不让 data.js 坏掉
  try { new Function('window', next); }
  catch (e) { return { ok: false, error: '写入后语法检查失败，已放弃：' + e.message }; }

  var backup = '';
  try {
    backup = file + '.bak';
    fs.writeFileSync(backup, text, 'utf8');
    fs.writeFileSync(file, next, 'utf8');
  } catch (e) { return { ok: false, error: '写入失败：' + e.message }; }

  return { ok: true, changed: changed, backup: backup, size: next.length };
});

/* ============================================================
   智能扫描分析：选目录 + 递归遍历 + 进度回传 + 可中断
   只数文件名/大小/时间，不读文件内容，不联网，不改动任何文件
   ============================================================ */

// 系统目录黑名单：命中就整棵跳过（名字，不区分大小写）
var SCAN_SYS_DIRS = [
  'windows', 'system32', 'syswow64', 'program files', 'program files (x86)',
  'programdata', '$recycle.bin', 'system volume information', 'recovery',
  'boot', 'perflogs', '$windows.~bt', '$windows.~ws', 'windows.old'
  // 注意：node_modules 不在名单里——它是分析重点，必须扫进去
];
var SCAN_SYS_SET = {};
SCAN_SYS_DIRS.forEach(function (x) { SCAN_SYS_SET[x] = 1; });

var scanToken = 0;   // 每次新扫描 +1，旧扫描发现自己过期就自行退出

function scanNorm(p) { return String(p || '').replace(/\\/g, '/').toLowerCase().replace(/\/+$/, ''); }

// 选目录（客户端才有）
ipcMain.handle('scan-pick', async function () {
  var r = await dialog.showOpenDialog({
    title: '选一个文件或文件夹让 Probe 看看',
    properties: ['openFile', 'openDirectory']
  });
  if (r.canceled || !r.filePaths || !r.filePaths.length) return { ok: false, canceled: true };
  return { ok: true, path: r.filePaths[0] };
});

// 中断：把 token 作废即可，遍历循环每批都会检查
ipcMain.handle('scan-stop', function () { scanToken++; return { ok: true }; });

// 深入分析：只把一段整理好的提问文字写进剪贴板，由用户自己粘到对话里发。
// Probe 不联网、不自动发送、不读文件内容，一个字节都不会自己外发。
ipcMain.handle('deep-copy', function (evt, text) {
  try {
    clipboard.writeText(String(text || ''));
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
});

// 网络查询：只用系统默认浏览器打开必应搜索页，文件名由前端拼进网址，路径不外发。
// Probe 自己不联网、不读搜索结果、不替用户点任何东西。
ipcMain.handle('open-web', function (evt, url) {
  try {
    if (!/^https:\/\/www\.bing\.com\/search\?q=/.test(String(url || ''))) {
      return { ok: false, error: '只允许打开必应搜索' };
    }
    shell.openExternal(String(url));
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
});

// 二期第13轮：项目类型识别 + 内容摘要
// 只多读一个 package.json 清单文件（限 512KB），不读源码、不联网、不改动任何文件、不外发。
// 找不到、读不懂就返回 found:false，让前台不显示——守住「不认识就说不认识」。
function detectProject(entries, root) {
  var rootNorm = scanNorm(root);
  // 找最浅的那个 package.json（最多看到第 6 层，避免钻进 node_modules 里的第三方包）
  var pkgEntry = null;
  for (var i = 0; i < entries.length; i++) {
    var e = entries[i];
    if (!e.isDir && String(e.name).toLowerCase() === 'package.json' && e.depth <= 6) {
      if (!pkgEntry || e.depth < pkgEntry.depth) pkgEntry = e;
    }
  }
  if (!pkgEntry) return { found: false };

  var pkg;
  try {
    var stt = fs.statSync(pkgEntry.full);
    if (!stt.isFile() || stt.size > 512 * 1024) return { found: false };
    pkg = JSON.parse(fs.readFileSync(pkgEntry.full, 'utf8'));
  } catch (err) {
    return { found: false };
  }
  if (!pkg || typeof pkg !== 'object') return { found: false };

  var deps = {};
  Object.keys(pkg.dependencies || {}).forEach(function (k) { deps[k] = 1; });
  Object.keys(pkg.devDependencies || {}).forEach(function (k) { deps[k] = 1; });

  var isElectron = !!(deps.electron || deps['electron-builder'] || deps['@electron/packager']);
  var framework = '';
  if (deps.react || deps['react-dom']) framework = 'React';
  else if (deps.vue || deps.nuxt) framework = 'Vue';
  else if (deps.next) framework = 'Next.js';
  else if (deps.express) framework = 'Express';

  var kinds = [];
  if (isElectron) kinds.push('Electron');
  if (framework) kinds.push(framework);
  if (!kinds.length) kinds.push('Node.js');

  // 数依赖包数量。pnpm 会把真实包放进 node_modules/.pnpm，顶层只剩软链；
  // 优先数 .pnpm 里的，普通 npm 项目再退回数顶层。只数这一份 package.json 同级的 node_modules。
  var pkgDir = String(pkgEntry.full).replace(/[\\/]package\.json$/i, '');
  var pkgPrefix = scanNorm(pkgDir) + '/node_modules/';
  var topCount = 0, pnpmCount = 0;
  for (var j = 0; j < entries.length; j++) {
    var d = entries[j];
    if (!d.isDir) continue;
    var dn = scanNorm(d.full);
    if (dn.indexOf(pkgPrefix) !== 0) continue;
    var rest = dn.slice(pkgPrefix.length);
    if (!rest || rest.indexOf('/') >= 0) continue;
    if (rest === '.pnpm') continue;
    topCount++;
  }
  var pnpmPrefix = pkgPrefix + '.pnpm/';
  for (var k = 0; k < entries.length; k++) {
    var pd = entries[k];
    if (!pd.isDir) continue;
    var pn = scanNorm(pd.full);
    if (pn.indexOf(pnpmPrefix) !== 0) continue;
    var prest = pn.slice(pnpmPrefix.length);
    if (prest && prest.indexOf('/') < 0) pnpmCount++;
  }
  var pkgCount = pnpmCount || topCount;

  var withComma = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var mainFile = typeof pkg.main === 'string' && pkg.main ? pkg.main : 'index.js（默认）';
  var text = '这是一个 ' + kinds.join(' + ') + ' 项目，主程序入口是 ' + mainFile;
  if (pkgCount) text += '，装了 ' + withComma(pkgCount) + ' 个依赖包';
  text += '。';

  return {
    found: true,
    name: String(pkg.name || path.basename(pkgDir)),
    root: pkgDir,
    kinds: kinds,
    main: mainFile,
    pkgCount: pkgCount,
    depCount: Object.keys(pkg.dependencies || {}).length,
    devDepCount: Object.keys(pkg.devDependencies || {}).length,
    text: text
  };
}

// 二期第14轮：关联识别——把散落的条目串成「谁管着谁」的关系
// 只用已扫到的路径和文件名推断，不读源码、不联网、不改文件。
// 返回 { 条目rel: [{rel:关联条目rel, text:关系说明}] }，只关联本次真实扫到的条目，保证前台能跳过去。
function detectLinks(entries) {
  var LOCK = { 'package-lock.json': 1, 'pnpm-lock.yaml': 1, 'yarn.lock': 1 };
  // 按父目录分组
  var byParent = {};
  entries.forEach(function (e) {
    var p = String(e.rel || '');
    var i = p.lastIndexOf('/');
    var parent = i < 0 ? '' : p.slice(0, i);
    var name = i < 0 ? p : p.slice(i + 1);
    if (!byParent[parent]) byParent[parent] = {};
    byParent[parent][name] = e;
  });
  var links = {};
  function add(from, text, to) {
    if (!from || !to || from === to) return;
    if (!links[from]) links[from] = [];
    for (var i = 0; i < links[from].length; i++) if (links[from][i].rel === to) return;
    links[from].push({ rel: to, text: text });
  }

  Object.keys(byParent).forEach(function (parent) {
    // pnpm 会把几百个子包各自塞进 node_modules/.pnpm/xxx/node_modules，
    // 那些内部的 package.json / dist 不是用户想看的项目结构，只算项目顶层的关联。
    if (/(^|\/)node_modules(\/|$)/.test(parent)) return;
    var g = byParent[parent];
    var prefix = parent ? parent + '/' : '';
    var nameOf = function (n) { return g[n] ? prefix + n : ''; };
    var has = function (n) { return !!g[n]; };

    var pkg = nameOf('package.json');
    var locks = Object.keys(LOCK).filter(has).map(nameOf).filter(Boolean);
    var mods = nameOf('node_modules');
    var src = nameOf('src');
    var dist = nameOf('dist');
    var build = nameOf('build');

    // 组1：node_modules ← package.json + 锁文件
    if (mods) {
      if (pkg) add(mods, '归 package.json 管：装哪些包由它说了算', pkg);
      locks.forEach(function (lk) { add(mods, '锁文件记着里面每个包的确切版本：' + lk.split('/').pop(), lk); });
    }
    // 组2：锁文件 ← node_modules + package.json
    locks.forEach(function (lk) {
      if (mods) add(lk, '管着 node_modules 里的依赖包', mods);
      if (pkg) add(lk, '由 package.json 生成，改依赖后会跟着变', pkg);
    });
    // 组3：dist / build ← package.json + src
    [dist, build].filter(Boolean).forEach(function (out) {
      if (pkg) add(out, '由 package.json 里的构建命令生成', pkg);
      if (src) add(out, '源码在 src，删了能重新构建', src);
    });
  });
  return links;
}

// 遍历一个目录，边扫边把进度发回界面
ipcMain.handle('scan-start', async function (evt, opts) {
  opts = opts || {};
  var root = String(opts.root || '');
  if (!root) return { ok: false, error: '没有选文件夹' };

  var stat = fs.promises.stat;
  var readdir = fs.promises.readdir;
  var isDirRoot = false;
  try { isDirRoot = (await stat(root)).isDirectory(); }
  catch (e) { return { ok: false, error: '读不到这个路径：' + e.message }; }

  var token = ++scanToken;
  var myToken = token;
  var t0 = Date.now();

  // 后台设置的排除目录（绝对路径前缀）
  var excludes = (opts.excludeDirs || []).map(scanNorm).filter(Boolean);
  var MAX_FILES = 50000;
  var entries = [];              // 每条：{name,rel,full,isDir,size,mtime,depth}
  var count = 0, totalSize = 0;
  var skippedSys = 0, skippedExcl = 0, skippedDenied = 0, shallow = false;
  var lastEmit = 0;

  function emit(force) {
    var now = Date.now();
    if (force || now - lastEmit > 120) {
      lastEmit = now;
      try { evt.sender.send('scan-progress', { count: count, size: totalSize }); } catch (e) {}
    }
  }

  function excluded(p) {
    var n = scanNorm(p);
    for (var i = 0; i < excludes.length; i++) {
      if (n === excludes[i] || n.indexOf(excludes[i] + '/') === 0) return true;
    }
    return false;
  }

  // 递归：返回该目录（含子级）的总字节数
  async function walk(dir, rel, depth) {
    if (myToken !== scanToken) return 0;
    var names;
    try { names = await readdir(dir, { withFileTypes: true }); }
    catch (e) { skippedDenied++; return 0; }

    var subtotal = 0;
    for (var i = 0; i < names.length; i++) {
      if (myToken !== scanToken) return subtotal;
      var ent = names[i];
      var name = ent.name;
      var full = path.join(dir, name);
      var r = rel ? rel + '/' + name : name;

      var isDir = ent.isDirectory();
      if (!isDir && !ent.isFile() && !ent.isSymbolicLink()) continue;   // 管道、设备之类不算

      // 超过 5 万个文件自动切浅层：只留前两层，下面不再深入
      if (shallow && depth >= 2) {
        if (isDir) { entries.push({ name: name, rel: r, full: full, isDir: true, size: 0, mtime: 0, depth: depth, shallow: true }); }
        continue;
      }

      if (isDir) {
        // 系统目录名（根目录本身除外，用户自己选的不拦）
        if (depth > 0 && SCAN_SYS_SET[name.toLowerCase()]) { skippedSys++; continue; }
        if (excluded(full)) { skippedExcl++; continue; }
        var e = { name: name, rel: r, full: full, isDir: true, size: 0, mtime: 0, depth: depth };
        var slot = entries.length;
        entries.push(e);
        var sub = await walk(full, r, depth + 1);
        e.size = sub;
        subtotal += sub;
      } else {
        if (excluded(full)) { skippedExcl++; continue; }
        var sz = 0, mt = 0;
        try { var stt = await stat(full); sz = stt.size; mt = stt.mtimeMs; }
        catch (e2) { skippedDenied++; }
        entries.push({ name: name, rel: r, full: full, isDir: false, size: sz, mtime: mt, depth: depth });
        subtotal += sz;
        count++;
        totalSize += sz;
        if (count >= MAX_FILES && !shallow) { shallow = true; }
        emit(false);
      }
    }
    return subtotal;
  }

  var stopped = false;
  if (isDirRoot) {
    var rootName = path.basename(root);
    var rootEnt = { name: rootName, rel: rootName, full: root, isDir: true, size: 0, mtime: 0, depth: 0 };
    var rootSlot = entries.length;
    entries.push(rootEnt);
    var rootSize = await walk(root, rootName, 1);
    if (myToken !== scanToken) stopped = true;
    rootEnt.size = rootSize;
    totalSize = rootSize;
  } else {
    var st = await stat(root);
    entries.push({
      name: path.basename(root), rel: path.basename(root), full: root,
      isDir: false, size: st.size, mtime: st.mtimeMs, depth: 0
    });
    count = 1;
    totalSize = st.size;
  }

  emit(true);
  // 二期：读清单文件识别项目类型。只读文件、不改任何东西、不联网。
  var project = { found: false };
  try { project = detectProject(entries, root); } catch (e) { project = { found: false }; }
  var links = {};
  try { links = detectLinks(entries); } catch (e) { links = {}; }
  return {
    ok: true, root: root, entries: entries,
    count: count, size: totalSize,
    skippedSys: skippedSys, skippedExcl: skippedExcl, skippedDenied: skippedDenied,
    shallow: shallow, stopped: stopped, elapsed: Date.now() - t0,
    project: project, links: links
  };
});

// ---- 纯文本界面不需要 GPU 加速 ----
app.commandLine.appendSwitch('disable-gpu');
app.commandLine.appendSwitch('disable-gpu-compositing');
app.commandLine.appendSwitch('disable-software-rasterizer');
app.commandLine.appendSwitch('in-process-gpu');
app.commandLine.appendSwitch('no-sandbox');

// 判断页面路径：打包后把页面复制到用户数据目录，跟 data.js 放一起，读写才是同一份；
// 没 data.js 就由 dataFile() 从模板生成，克隆下来不用手动改名
function getPagePath() {
  if (!app.isPackaged) return path.join(__dirname, '..', 'index.html');
  const packed = path.join(process.resourcesPath, 'app-files', 'index.html');
  const dst = path.join(app.getPath('userData'), 'index.html');
  try {
    if (fs.existsSync(packed)) fs.copyFileSync(packed, dst);
  } catch (e) { console.error('[page] 复制页面到用户目录失败：', e.message); }
  return fs.existsSync(dst) ? dst : packed;
}

let mainWin = null;

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 640,
    title: 'Probe',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    // 无边框：标题栏由页面自己画（index.html 里的 .tbar），窗口按钮也归页面管
    frame: false,
    backgroundColor: '#DDE6E3',
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      spellcheck: false
    }
  });

  Menu.setApplicationMenu(null);
  mainWin = win;

  // 最大化 / 还原时告诉页面换按钮图标
  const sendWinState = () => {
    try { win.webContents.send('win-state', { maximized: win.isMaximized() }); } catch (e) {}
  };
  win.on('maximize', sendWinState);
  win.on('unmaximize', sendWinState);

  // 支持 F5 / Ctrl+F5 刷新
  win.webContents.on('before-input-event', (event, input) => {
    if (input.key === 'F5') {
      event.preventDefault();
      if (input.control || input.meta) win.webContents.reloadIgnoringCache();
      else win.webContents.reload();
    }
  });

  win.once('ready-to-show', () => {
    win.show();
    win.focus();
  });

  // 先确保 data.js 存在（首次运行从 data.example.js 生成），再加载页面
  dataFile();
  win.loadFile(getPagePath());

  // 外部链接用默认浏览器打开
  win.webContents.setWindowOpenHandler(({ url }) => {
    require('electron').shell.openExternal(url);
    return { action: 'deny' };
  });
}

// 页面自绘标题栏上的三个按钮：最小化 / 最大化切换 / 关闭
function winOf(event) {
  return BrowserWindow.fromWebContents(event.sender) || mainWin;
}
ipcMain.handle('win-min', (event) => {
  const w = winOf(event);
  if (w) w.minimize();
  return true;
});
ipcMain.handle('win-max', (event) => {
  const w = winOf(event);
  if (!w) return false;
  if (w.isMaximized()) w.unmaximize();
  else w.maximize();
  return w.isMaximized();
});
ipcMain.handle('win-close', (event) => {
  const w = winOf(event);
  if (w) w.close();
  return true;
});
// 页面启动时问一次当前是不是最大化（决定四角圆角和按钮图标）
ipcMain.handle('win-state-ask', (event) => {
  const w = winOf(event);
  return { maximized: !!(w && w.isMaximized()) };
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
