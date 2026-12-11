/**
 * Probe · 预加载脚本
 * 作用：在网页和客户端主进程之间架一座小桥。
 * 网页没有权限读注册表，只能通过这里喊主进程去读。
 */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('wbAPI', {
  // 检查这台电脑上有哪些还没录进Probe的软件
  detect: function () { return ipcRenderer.invoke('detect-software'); },
  // 把用户勾选的软件录进主表 data.js
  record: function (payload) { return ipcRenderer.invoke('record-software', payload); },
  // 读主表里现有的软件清单（后台管理用）
  listSoftware: function () { return ipcRenderer.invoke('list-software'); },
  // 从主表里删掉一款软件（后台管理用）
  removeSoftware: function (id) { return ipcRenderer.invoke('remove-software', id); },
  // 后台改完直接存进 data.js（这样前台刷新就变，不用再导出）
  saveAdmin: function (payload) { return ipcRenderer.invoke('save-admin', payload); },
  // 给表格里的软件名称补真图标（Probe自己抓，不改数据文件）
  icons: function () { return ipcRenderer.invoke('software-icons'); },
  // 智能扫描分析：选文件夹 / 开始扫描 / 停止 / 接收进度
  pickScanDir: function () { return ipcRenderer.invoke('scan-pick'); },
  startScan: function (opts) { return ipcRenderer.invoke('scan-start', opts); },
  stopScan: function () { return ipcRenderer.invoke('scan-stop'); },
  // Skill 中央库：一次扫「中央库 + 各 AI 的 skill 目录」，只读
  skillsOverview: function () { return ipcRenderer.invoke('skills-overview'); },
  // 展开 skill 卡片时读整篇 SKILL.md：要害段落 + 完整原文，全是作者原文
  skillDetail: function (p) { return ipcRenderer.invoke('skill-detail', p); },
  // 在资源管理器里打开中央库里某个 skill 的目录
  hubOpen: function (p) { return ipcRenderer.invoke('hub-open', p); },
  scanReveal: function (p) { return ipcRenderer.invoke('scan-reveal', p); },
  // 挂载 / 撤销：只建链接、只删链接，实体目录不碰
  hubLink: function (name, ids) { return ipcRenderer.invoke('hub-link', name, ids); },
  hubUnlink: function (name, ids) { return ipcRenderer.invoke('hub-unlink', name, ids); },
  // 点已挂载卡片上的 AI 标签：传送门只删链接，客户端装的实体挪到 D 盘撤销区
  skillUnmount: function (ai, dir, force) { return ipcRenderer.invoke('skill-unmount', ai, dir, force); },
  // 从撤销区搬回那个 AI 的目录（恢复成已挂载）
  parkRestore: function (ai, name) { return ipcRenderer.invoke('park-restore', ai, name); },
  // 从 GitHub 拉一份仓库到 _sources，再挑里面的 skill 导进库
  hubClone: function (url) { return ipcRenderer.invoke('hub-clone', url); },
  hubImport: function (src, name) { return ipcRenderer.invoke('hub-import', src, name); },
  // 选一个文件夹当 Skill 库的位置（会记住）
  hubPick: function () { return ipcRenderer.invoke('hub-pick'); },
  // 深入分析：把整理好的提问文字复制到剪贴板（不联网、不自动发送）
  copyDeep: function (text) { return ipcRenderer.invoke('deep-copy', text); },
  // 网络查询：复制文件信息后，用系统默认浏览器打开必应搜索
  openWeb: function (url) { return ipcRenderer.invoke('open-web', url); },
  // 自绘标题栏上的窗口按钮：最小化 / 最大化切换 / 关闭
  winMin: function () { return ipcRenderer.invoke('win-min'); },
  winMax: function () { return ipcRenderer.invoke('win-max'); },
  winClose: function () { return ipcRenderer.invoke('win-close'); },
  // 主进程通知「已最大化 / 已还原」，页面据此换按钮图标
  onWinState: function (cb) {
    var fn = function (_e, s) { cb(s); };
    ipcRenderer.on('win-state', fn);
    return function () { ipcRenderer.removeListener('win-state', fn); };
  },
  // 页面启动时问一次当前是不是最大化
  winState: function () { return ipcRenderer.invoke('win-state-ask'); },
  onScanProgress: function (cb) {
    var fn = function (_e, p) { cb(p); };
    ipcRenderer.on('scan-progress', fn);
    return function () { ipcRenderer.removeListener('scan-progress', fn); };
  }
});
