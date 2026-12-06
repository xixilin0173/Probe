/* ============================================================
   Probe · 数据文件【示例模板】
   ------------------------------------------------------------
   这是给第一次使用 Probe 的人看的空模板：结构完整，数据为空。

   怎么用：
     1. 把本文件复制一份，改名为 data.js（放在同一个文件夹里）
     2. 打开界面，用「检测新装软件」或后台手动录入开始填数据
     3. 也可以直接照结构往 software / skills 数组里手写

   说明：
     - scanRules（扫描规则库）、categories（分类）、glossary（名词解释）
       属于软件功能配置，已原样保留，不用改
     - software / skills / skillNotes 是你的个人数据，这里是空的
 ============================================================ */

window.WB_DATA = {
  "version": "1.0",
  "updated": "2026-11-30",
  "owner": "",
  "categories": [
    {
      "id": "app",
      "name": "应用软件",
      "desc": "能双击打开、当作程序用。源码版、exe 版、绿色版都归这里。",
      "tags": [
        "exe安装包",
        "绿色版",
        "源码部署",
        "网页服务",
        "本地服务",
        "桌面程序",
        "双击打开",
        "客户端",
        "图形界面"
      ]
    },
    {
      "id": "skill",
      "name": "AI Agent 客户端安装Skill",
      "desc": "装进 WorkBuddy 的能力包，装上就会某项本领。",
      "tags": [
        "WorkBuddy技能",
        "能力包",
        "SKILL.md",
        "口令触发",
        "自动触发",
        "提示词",
        "技能卡片",
        "上下文压缩"
      ]
    },
    {
      "id": "plugin",
      "name": "插件与连接器",
      "desc": "连接外部服务或专家角色，给 WorkBuddy 接能力。",
      "tags": [
        "MCP",
        "连接器",
        "插件",
        "外部服务",
        "API对接",
        "数据源",
        "专家包",
        "工具集成",
        "授权"
      ]
    },
    {
      "id": "tool",
      "name": "开发工具",
      "desc": "命令行工具与运行环境，一般给别的软件当底座。",
      "tags": [
        "命令行",
        "运行环境",
        "包管理器",
        "编译器",
        "SDK",
        "依赖包",
        "Node.js",
        "pnpm",
        "Git",
        "构建工具",
        "环境变量"
      ]
    },
    {
      "id": "other",
      "name": "其他",
      "desc": "以上都不是时的兜底，保证任何新东西都有地方放。",
      "tags": [
        "未分类",
        "临时文件",
        "杂项",
        "兜底",
        "文档资料"
      ]
    }
  ],
  "glossary": {
    "app": [
      [
        "源码",
        "软件的原始图纸，改它才能改软件的功能"
      ],
      [
        "端口",
        "软件在这台电脑上的门牌号，浏览器靠它找到服务"
      ],
      [
        "构建",
        "把源码加工成能直接运行的程序，相当于把面粉做成面包"
      ],
      [
        "服务",
        "在后台一直运行的程序，关掉它网页就打不开了"
      ],
      [
        "pnpm",
        "装软件包、跑命令的工具，相当于项目的应用商店 + 启动器"
      ]
    ],
    "skill": [
      [
        "Skill",
        "给 WorkBuddy 加的一项本领，装上就会"
      ],
      [
        "token",
        "AI 读写的字数单位，越少越省"
      ],
      [
        "上下文",
        "AI 当前记住的聊天内容"
      ],
      [
        "触发词",
        "你说这句话，它就自动干活"
      ],
      [
        "自动触发",
        "不用你说，它自己判断何时干活"
      ],
      [
        "应用市场",
        "WorkBuddy 里挑现成技能的地方"
      ]
    ],
    "plugin": [
      [
        "连接器",
        "把外部服务接进来的通道"
      ],
      [
        "接口",
        "两个程序之间对话的约定"
      ],
      [
        "授权",
        "允许访问某个服务的许可"
      ],
      [
        "专家包",
        "封装好的专业角色和方法"
      ]
    ],
    "tool": [
      [
        "硬链接",
        "同一份文件的两个名字，不额外占空间"
      ],
      [
        "本体",
        "文件真正的那一份，桌面快捷方式只是指向它"
      ],
      [
        "内核",
        "软件里真正干活的核心程序，外面只是壳"
      ],
      [
        "环境变量",
        "提前写好的系统设置，告诉程序去哪个文件夹找东西"
      ],
      [
        "仓库",
        "所有现成的包统一存放、大家一起用的地方"
      ],
      [
        "npm",
        "Node.js 自带的装包工具，装的东西都从网上下载"
      ],
      [
        "Node.js",
        "让 JavaScript 能在电脑上跑起来的环境，很多工具靠它"
      ],
      [
        "依赖",
        "别人写好、你的软件直接拿来用的现成功能"
      ],
      [
        "Vite",
        "把源码快速编译成浏览器能打开的网页的工具"
      ],
      [
        "esbuild",
        "负责把代码压缩打包的引擎，Vite 内部用它"
      ],
      [
        "Electron",
        "用网页技术做电脑客户端窗口的框架，微信桌面版就是这类"
      ],
      [
        "electron-builder",
        "把做好的源码打包成 exe 安装包的工具"
      ],
      [
        "编译",
        "把一种代码翻译成电脑或浏览器能直接读的格式"
      ],
      [
        "打包",
        "把散落的文件收拢成一个能双击运行的整体"
      ],
      [
        "命令行",
        "用打字下指令的方式操作电脑，不用鼠标点"
      ],
      [
        "exe",
        "Windows 上双击就能运行的程序文件"
      ],
      [
        "Cursor",
        "写代码用的编辑器，比普通记事本更适合改程序"
      ],
      [
        "数据库",
        "按表格存数据的地方，软件关掉数据还在"
      ],
      [
        "配置文件",
        "存软件设置的文件，改它就能改软件的行为"
      ]
    ],
    "other": [
      [
        "路径",
        "文件在电脑里的具体位置，比如 D:\\软件\\xxx.exe"
      ],
      [
        "缓存",
        "提前存好的一份，下次直接用，不用重新下载"
      ]
    ]
  },
  "glossaryRev": 12,
  "entryRules": [
    {
      "t": "复用本体 → 写本体位置",
      "d": "这个东西仓库里已经有了，就记仓库里那一份的位置，不用记项目里的入口。",
      "c": "realPath"
    },
    {
      "t": "新装 → 写新装地址",
      "d": "这次是真新装的，记它实际装到的位置——你打开能看到的那个地址。",
      "c": "path"
    },
    {
      "t": "有内核 → 标明内核位置",
      "d": "带独立内核的软件（比如 Electron），除了入口，还要把内核原件位置标出来。",
      "c": "kernelPath"
    }
  ],
  "glossarySoftware": [
    {
      "w": "源码",
      "d": "软件的原始配方，要加工才能用"
    },
    {
      "w": "pnpm",
      "d": "装东西用的工具"
    },
    {
      "w": "依赖",
      "d": "别人写好的现成功能"
    },
    {
      "w": "端口",
      "d": "软件在这台电脑的门牌号"
    },
    {
      "w": "构建",
      "d": "把源码变成能打开的网页"
    },
    {
      "w": "服务",
      "d": "软件在后台一直运行着，你才能用浏览器访问"
    }
  ],
  "glossarySkill": [
    {
      "w": "Skill",
      "d": "给 WorkBuddy 加的一项本领，装上就会"
    },
    {
      "w": "token",
      "d": "AI 读写的字数单位，越少越省"
    },
    {
      "w": "上下文",
      "d": "AI 当前记住的聊天内容"
    },
    {
      "w": "触发词",
      "d": "你说这句话，它就自动干活"
    },
    {
      "w": "自动触发",
      "d": "不用你说，它自己判断何时干活"
    },
    {
      "w": "应用市场",
      "d": "WorkBuddy 里挑现成技能的地方"
    }
  ],
  "scanRules": [
    {
      "id": "r001",
      "match": {
        "type": "dir",
        "name": "Windows"
      },
      "title": "系统文件夹",
      "what": "Windows 自己的程序和文件都在这里",
      "why": "装系统时自动生成",
      "risk": "keep",
      "consequence": "系统可能起不来",
      "recover": "只能重装系统恢复",
      "learn": "系统文件夹不能动，名字再怪也别删",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r002",
      "match": {
        "type": "dir",
        "name": "System32"
      },
      "title": "系统核心文件",
      "what": "放系统运行最重要的程序",
      "why": "装系统时生成",
      "risk": "keep",
      "consequence": "系统可能起不来",
      "recover": "只能用安装盘修复",
      "learn": "名字带 32，但 64 位系统也照样用它",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r003",
      "match": {
        "type": "dir",
        "name": "SysWOW64"
      },
      "title": "老程序兼容层",
      "what": "放给 32 位老软件用的系统文件",
      "why": "为了兼容老软件而存在",
      "risk": "keep",
      "consequence": "老软件可能打不开",
      "recover": "只能重装系统",
      "learn": "它和 System32 正好相反，里面才是 32 位文件",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r004",
      "match": {
        "type": "dir",
        "name": "Program Files"
      },
      "title": "软件安装目录",
      "what": "64 位软件默认装这里",
      "why": "安装软件时自动建",
      "risk": "keep",
      "consequence": "软件可能打不开",
      "recover": "重新安装那个软件",
      "learn": "大多数正经软件都装在这里",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r005",
      "match": {
        "type": "dir",
        "name": "Program Files (x86)"
      },
      "title": "老软件安装目录",
      "what": "32 位软件默认装这里",
      "why": "安装老软件时自动建",
      "risk": "keep",
      "consequence": "老软件可能打不开",
      "recover": "重新安装那个软件",
      "learn": "名字带 x86 表示这是 32 位软件用的",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r006",
      "match": {
        "type": "dir",
        "name": "ProgramData"
      },
      "title": "软件公共数据",
      "what": "所有账号共用的软件设置和数据",
      "why": "软件安装时生成",
      "risk": "keep",
      "consequence": "软件设置丢失",
      "recover": "多数恢复不了",
      "learn": "普通用户平时看不到这个文件夹",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r007",
      "match": {
        "type": "dir",
        "name": "AppData"
      },
      "title": "个人软件数据",
      "what": "你自己账号的软件设置和缓存",
      "why": "软件运行时生成",
      "risk": "careful",
      "consequence": "登录状态和软件设置会丢",
      "recover": "多数恢复不了",
      "learn": "里面 Local 下的 Cache 一般可以清，但别整文件夹删",
      "tags": [
        "系统",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r008",
      "match": {
        "type": "dir",
        "name": "Users"
      },
      "title": "用户文件夹",
      "what": "每个账号一个文件夹",
      "why": "建系统账号时生成",
      "risk": "keep",
      "consequence": "用户文件全部丢失",
      "recover": "不可恢复",
      "learn": "绝对不要对整个用户目录动手",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r009",
      "match": {
        "type": "dir",
        "name": "Temp"
      },
      "title": "系统临时文件夹",
      "what": "软件临时放东西的地方",
      "why": "软件运行时生成",
      "risk": "safe",
      "consequence": "基本没影响",
      "recover": "系统会自动重建",
      "learn": "可以定期清理，关掉软件再清更稳",
      "tags": [
        "系统",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r010",
      "match": {
        "type": "dir",
        "name": "$Recycle.Bin"
      },
      "title": "回收站",
      "what": "你删掉的东西先放这里",
      "why": "删除文件时生成",
      "risk": "careful",
      "consequence": "回收站里的东西彻底没了",
      "recover": "不可恢复",
      "learn": "清空前想清楚，从这儿还能救回来",
      "tags": [
        "系统",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r011",
      "match": {
        "type": "dir",
        "name": "Recovery"
      },
      "title": "系统恢复文件",
      "what": "系统出问题时用来恢复",
      "why": "系统自动生成",
      "risk": "keep",
      "consequence": "恢复功能失效",
      "recover": "不可恢复",
      "learn": "Windows 恢复环境也在这里",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r012",
      "match": {
        "type": "dir",
        "name": "Boot"
      },
      "title": "启动文件",
      "what": "电脑开机要读的文件",
      "why": "装系统时生成",
      "risk": "keep",
      "consequence": "电脑可能无法开机",
      "recover": "只能用安装盘修复",
      "learn": "体积很小，别碰",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r013",
      "match": {
        "type": "dir",
        "name": "PerfLogs"
      },
      "title": "性能日志",
      "what": "系统记录性能问题的日志",
      "why": "系统自动生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "会自动重建",
      "learn": "能删，但省不了多少空间",
      "tags": [
        "系统",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r014",
      "match": {
        "type": "dir",
        "name": "Fonts"
      },
      "title": "系统字体",
      "what": "Windows 自带的字库",
      "why": "装系统时生成",
      "risk": "keep",
      "consequence": "界面文字变样",
      "recover": "只能从系统还原恢复",
      "learn": "想装新字体也是往这里放",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r015",
      "match": {
        "type": "dir",
        "name": "WindowsApps"
      },
      "title": "商店应用",
      "what": "从微软商店装的应用",
      "why": "商店安装时生成",
      "risk": "keep",
      "consequence": "商店应用打不开",
      "recover": "重新安装应用",
      "learn": "权限特殊，通常也删不动",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r016",
      "match": {
        "type": "dir",
        "name": "WinSxS"
      },
      "title": "系统组件仓库",
      "what": "Windows 存放备用组件的地方",
      "why": "系统更新时生成",
      "risk": "keep",
      "consequence": "系统更新和修复会出错",
      "recover": "用系统自带的磁盘清理",
      "learn": "千万别手动删，它看起来很大其实是硬链接",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r017",
      "match": {
        "type": "dir",
        "name": "Installer"
      },
      "title": "安装缓存",
      "what": "软件安装时留下的临时安装文件",
      "why": "装软件时生成",
      "risk": "careful",
      "consequence": "某些软件卸载和修复会失败",
      "recover": "重新安装那个软件",
      "learn": "用系统自带的磁盘清理处理更安全",
      "tags": [
        "系统",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r018",
      "match": {
        "type": "dir",
        "name": "Assembly"
      },
      "title": "程序集缓存",
      "what": ".NET 程序用到的共享代码",
      "why": "系统或开发工具生成",
      "risk": "keep",
      "consequence": "某些程序打不开",
      "recover": "重装对应运行环境",
      "learn": "普通用户用不到但别删",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r019",
      "match": {
        "type": "dir",
        "name": "Documents and Settings"
      },
      "title": "老版用户目录",
      "what": "XP 时代的用户文件夹",
      "why": "老系统升级留下的",
      "risk": "keep",
      "consequence": "老程序可能找不到配置",
      "recover": "不可恢复",
      "learn": "新系统里一般只是个快捷方式",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r020",
      "match": {
        "type": "dir",
        "name": "Public"
      },
      "title": "公共用户文件夹",
      "what": "所有账号都能看到的文件",
      "why": "系统自动生成",
      "risk": "careful",
      "consequence": "共享文件丢失",
      "recover": "不可恢复",
      "learn": "桌面和下载有时会被放到这里",
      "tags": [
        "系统",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r021",
      "match": {
        "type": "dir",
        "name": "Local Settings"
      },
      "title": "老版本地设置",
      "what": "老系统的应用数据目录",
      "why": "老系统升级留下",
      "risk": "careful",
      "consequence": "老程序配置丢失",
      "recover": "不可恢复",
      "learn": "新系统里一般只是个快捷方式",
      "tags": [
        "系统",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r022",
      "match": {
        "type": "dir",
        "name": "Cookies"
      },
      "title": "老版浏览器记录",
      "what": "老系统存网站登录状态的地方",
      "why": "老浏览器生成",
      "risk": "safe",
      "consequence": "老浏览器的登录失效",
      "recover": "重新登录就行",
      "learn": "现在的浏览器不用这个",
      "tags": [
        "系统",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r023",
      "match": {
        "type": "dir",
        "name": "Recent"
      },
      "title": "最近打开记录",
      "what": "系统记录的\"最近使用\"快捷方式",
      "why": "打开文件时生成",
      "risk": "safe",
      "consequence": "开始菜单的最近列表清空",
      "recover": "会自动重建",
      "learn": "删的是记录，不是你的文件",
      "tags": [
        "系统",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r024",
      "match": {
        "type": "dir",
        "name": "Start Menu"
      },
      "title": "开始菜单",
      "what": "开始菜单里的快捷方式",
      "why": "装软件时生成",
      "risk": "careful",
      "consequence": "开始菜单图标丢失",
      "recover": "重建快捷方式",
      "learn": "别对整个目录动手",
      "tags": [
        "系统",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r025",
      "match": {
        "type": "dir",
        "name": "SendTo"
      },
      "title": "右键发送到菜单",
      "what": "右键菜单里\"发送到\"的选项",
      "why": "系统生成",
      "risk": "keep",
      "consequence": "右键菜单少几项",
      "recover": "可以手动加回",
      "learn": "很小，没必要动",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r026",
      "match": {
        "type": "dir",
        "name": "Downloaded Installations"
      },
      "title": "下载的安装包",
      "what": "一些软件下载好的安装程序",
      "why": "软件安装器生成",
      "risk": "safe",
      "consequence": "省点空间",
      "recover": "重新下载安装包",
      "learn": "删了以后重装要再下一次",
      "tags": [
        "系统",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r027",
      "match": {
        "type": "dir",
        "name": "Microsoft.NET"
      },
      "title": ".NET 运行环境",
      "what": "微软的开发运行环境",
      "why": "装相关软件时生成",
      "risk": "keep",
      "consequence": "依赖它的软件打不开",
      "recover": "重新安装 .NET",
      "learn": "很多软件都靠它跑",
      "tags": [
        "系统",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r028",
      "match": {
        "type": "dir",
        "name": "Application Data"
      },
      "title": "老版应用数据",
      "what": "XP 时代的应用配置",
      "why": "老系统升级留下",
      "risk": "careful",
      "consequence": "老程序配置丢失",
      "recover": "不可恢复",
      "learn": "新系统里一般只是个快捷方式",
      "tags": [
        "系统",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r029",
      "match": {
        "type": "dir",
        "name": "CrashDumps"
      },
      "title": "崩溃记录",
      "what": "程序崩溃时留下的记录文件",
      "why": "程序崩溃时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "会自动重建",
      "learn": "对普通用户没用",
      "tags": [
        "系统",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r030",
      "match": {
        "type": "dir",
        "name": "Windows.old"
      },
      "title": "旧系统备份",
      "what": "升级 Windows 后留下的老系统",
      "why": "系统升级自动生成",
      "risk": "careful",
      "consequence": "不能退回旧系统了",
      "recover": "不可恢复",
      "learn": "确认新系统稳定后再用磁盘清理删",
      "tags": [
        "系统",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r031",
      "match": {
        "type": "dir",
        "name": "node_modules"
      },
      "title": "项目依赖包",
      "what": "第三方代码包的家，项目要用的现成代码",
      "why": "执行 npm 或 pnpm 安装时生成",
      "risk": "safe",
      "consequence": "项目跑不起来",
      "recover": "在项目目录执行 pnpm install 装回",
      "learn": "这是最值得清理的目录，往往占几个 G",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r032",
      "match": {
        "type": "dir",
        "name": ".git"
      },
      "title": "版本存档柜",
      "what": "记录每一次代码改动，能回退到任意一版",
      "why": "执行 git init 时生成",
      "risk": "keep",
      "consequence": "全部历史丢失",
      "recover": "不可恢复",
      "learn": "删了就再也找不回旧版本，千万别动",
      "tags": [
        "开发",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r033",
      "match": {
        "type": "dir",
        "name": ".github"
      },
      "title": "自动化配置",
      "what": "给 GitHub 用的自动任务和说明",
      "why": "手动创建",
      "risk": "careful",
      "consequence": "自动任务失效",
      "recover": "从备份或历史记录恢复",
      "learn": "对本地运行没影响但别乱删",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r034",
      "match": {
        "type": "dir",
        "name": ".vscode"
      },
      "title": "编辑器设置",
      "what": "VS Code 对这个项目的个性化设置",
      "why": "打开编辑器时生成",
      "risk": "careful",
      "consequence": "编辑器设置丢失",
      "recover": "重新设置一遍",
      "learn": "不影响项目本身运行",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r035",
      "match": {
        "type": "dir",
        "name": ".idea"
      },
      "title": "编辑器设置",
      "what": "JetBrains 系列编辑器对这个项目的设置",
      "why": "用 IDEA 打开项目时生成",
      "risk": "careful",
      "consequence": "编辑器设置丢失",
      "recover": "重新设置一遍",
      "learn": "不影响项目本身运行",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r036",
      "match": {
        "type": "dir",
        "name": "dist"
      },
      "title": "打包产物",
      "what": "项目打包后给别人用的成品",
      "why": "执行打包命令时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新执行一次打包",
      "learn": "随时能 rebuild，是清理重点",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r037",
      "match": {
        "type": "dir",
        "name": "build"
      },
      "title": "构建中间产物",
      "what": "编译过程中产生的临时文件",
      "why": "执行构建命令时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新构建",
      "learn": "不是源码，删了不影响",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r038",
      "match": {
        "type": "dir",
        "name": "out"
      },
      "title": "输出目录",
      "what": "编译或转换后的结果文件",
      "why": "执行构建命令时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新构建",
      "learn": "不同框架含义略有差别，但都可以重建",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r039",
      "match": {
        "type": "dir",
        "name": "target"
      },
      "title": "编译输出",
      "what": "编译产生的文件",
      "why": "执行编译命令时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新编译",
      "learn": "Java 和 Rust 项目常见",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r040",
      "match": {
        "type": "dir",
        "name": ".next"
      },
      "title": "框架缓存",
      "what": "Next.js 生成的构建缓存",
      "why": "运行或构建时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次运行自动重建",
      "learn": "前端框架缓存",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r041",
      "match": {
        "type": "dir",
        "name": ".nuxt"
      },
      "title": "框架缓存",
      "what": "Nuxt 生成的构建缓存",
      "why": "运行或构建时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次运行自动重建",
      "learn": "前端框架缓存",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r042",
      "match": {
        "type": "dir",
        "name": ".svelte-kit"
      },
      "title": "框架缓存",
      "what": "SvelteKit 生成的构建缓存",
      "why": "运行或构建时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次运行自动重建",
      "learn": "前端框架缓存",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r043",
      "match": {
        "type": "dir",
        "name": ".turbo"
      },
      "title": "构建缓存",
      "what": "Turbo 工具记住的上次构建结果",
      "why": "构建时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次构建重算，稍慢一点",
      "learn": "只为加速，不是必需",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r044",
      "match": {
        "type": "dir",
        "name": ".cache"
      },
      "title": "通用缓存",
      "what": "各种工具放缓存的地方",
      "why": "工具运行时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "自动重建",
      "learn": "名字就是缓存，可以清",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r045",
      "match": {
        "type": "dir",
        "name": "__pycache__"
      },
      "title": "Python 缓存",
      "what": "Python 把代码编译后的加速文件",
      "why": "运行 Python 时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次运行自动重建",
      "learn": "删了只是第一次运行稍慢",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r046",
      "match": {
        "type": "dir",
        "name": ".venv"
      },
      "title": "Python 虚拟环境",
      "what": "这个项目专用的 Python 环境",
      "why": "创建虚拟环境时生成",
      "risk": "safe",
      "consequence": "要重新装一遍依赖",
      "recover": "按项目要求重新创建",
      "learn": "体积不小，可以重建",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r047",
      "match": {
        "type": "dir",
        "name": "venv"
      },
      "title": "Python 虚拟环境",
      "what": "这个项目专用的 Python 环境",
      "why": "创建虚拟环境时生成",
      "risk": "safe",
      "consequence": "要重新装一遍依赖",
      "recover": "按项目要求重新创建",
      "learn": "和 .venv 是一回事",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r048",
      "match": {
        "type": "dir",
        "name": "env"
      },
      "title": "环境目录",
      "what": "可能是虚拟环境，也可能是你放配置的地方",
      "why": "手动或工具生成",
      "risk": "careful",
      "consequence": "看具体内容",
      "recover": "看里面是什么再决定",
      "learn": "名字太笼统，先看清楚再删",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r049",
      "match": {
        "type": "dir",
        "name": ".pytest_cache"
      },
      "title": "测试缓存",
      "what": "pytest 记住上次测了哪些",
      "why": "跑测试时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次跑测试重建",
      "learn": "纯粹加速",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r050",
      "match": {
        "type": "dir",
        "name": ".mypy_cache"
      },
      "title": "检查缓存",
      "what": "类型检查工具记住的结果",
      "why": "跑检查时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次检查重建",
      "learn": "纯粹加速",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r051",
      "match": {
        "type": "dir",
        "name": ".tox"
      },
      "title": "测试环境",
      "what": "tox 创建的多版本测试环境",
      "why": "跑测试时生成",
      "risk": "safe",
      "consequence": "要重新创建",
      "recover": "重新运行 tox",
      "learn": "体积较大可重建",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r052",
      "match": {
        "type": "dir",
        "name": ".gradle"
      },
      "title": "构建缓存",
      "what": "Gradle 记住的构建结果",
      "why": "构建时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次构建重算",
      "learn": "Android 和 Java 项目常见",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r053",
      "match": {
        "type": "dir",
        "name": ".m2"
      },
      "title": "依赖仓库",
      "what": "Maven 下载的依赖包",
      "why": "构建时生成",
      "risk": "safe",
      "consequence": "要重新下载",
      "recover": "联网重新拉取",
      "learn": "体积很大，联网不便时别删",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r054",
      "match": {
        "type": "dir",
        "name": ".settings"
      },
      "title": "编辑器配置",
      "what": "Eclipse 系编辑器的项目设置",
      "why": "用 Eclipse 打开时生成",
      "risk": "careful",
      "consequence": "编辑器设置丢失",
      "recover": "重新设置",
      "learn": "不影响代码运行",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r055",
      "match": {
        "type": "dir",
        "name": ".classpath"
      },
      "title": "编辑器配置",
      "what": "Eclipse 用来找代码的配置文件",
      "why": "用 Eclipse 打开时生成",
      "risk": "careful",
      "consequence": "编辑器报错",
      "recover": "重新生成",
      "learn": "删了代码还在",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r056",
      "match": {
        "type": "dir",
        "name": ".project"
      },
      "title": "编辑器配置",
      "what": "Eclipse 的项目描述文件",
      "why": "用 Eclipse 打开时生成",
      "risk": "careful",
      "consequence": "编辑器认不出项目",
      "recover": "重新生成",
      "learn": "删了代码还在",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r057",
      "match": {
        "type": "dir",
        "name": "coverage"
      },
      "title": "测试报告",
      "what": "测试覆盖了哪些代码的报告",
      "why": "跑测试时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新跑测试",
      "learn": "只是报告，删了不影响功能",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r058",
      "match": {
        "type": "dir",
        "name": ".nyc_output"
      },
      "title": "测试原始数据",
      "what": "生成覆盖率报告用的中间数据",
      "why": "跑测试时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新跑测试",
      "learn": "只是中间数据",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r059",
      "match": {
        "type": "dir",
        "name": ".parcel-cache"
      },
      "title": "构建缓存",
      "what": "Parcel 记住的构建结果",
      "why": "构建时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次构建重算",
      "learn": "加速用的",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r060",
      "match": {
        "type": "dir",
        "name": ".yarn"
      },
      "title": "包管理器缓存",
      "what": "Yarn 下载过的包",
      "why": "装依赖时生成",
      "risk": "safe",
      "consequence": "要重新下载",
      "recover": "联网重新装",
      "learn": "体积不小",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r061",
      "match": {
        "type": "dir",
        "name": ".pnpm-store"
      },
      "title": "包管理器仓库",
      "what": "pnpm 在本机的共享包仓库",
      "why": "装依赖时生成",
      "risk": "safe",
      "consequence": "要重新下载",
      "recover": "联网重新装",
      "learn": "删之前确认其他项目还要不要",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r062",
      "match": {
        "type": "dir",
        "name": "packages"
      },
      "title": "多项目源码",
      "what": "一个项目里拆出来的多个子项目",
      "why": "开发者手动组织",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "这是源码不是缓存",
      "tags": [
        "开发",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r063",
      "match": {
        "type": "dir",
        "name": "src"
      },
      "title": "源代码",
      "what": "项目真正的核心代码",
      "why": "开发者手动组织",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "绝对别删",
      "tags": [
        "开发",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r064",
      "match": {
        "type": "dir",
        "name": "lib"
      },
      "title": "库代码",
      "what": "项目自己写的共用代码",
      "why": "开发者手动组织",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "不是第三方库时尤其别删",
      "tags": [
        "开发",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r065",
      "match": {
        "type": "dir",
        "name": "bin"
      },
      "title": "可执行文件",
      "what": "项目用的命令或小工具",
      "why": "构建或手动放置",
      "risk": "careful",
      "consequence": "程序可能跑不起来",
      "recover": "重新生成或找回",
      "learn": "先看里面是什么",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r066",
      "match": {
        "type": "dir",
        "name": "obj"
      },
      "title": "编译中间文件",
      "what": ".NET 项目编译时的临时文件",
      "why": "编译时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新编译",
      "learn": "不是源码",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r067",
      "match": {
        "type": "dir",
        "name": "vendor"
      },
      "title": "第三方代码",
      "what": "项目直接放进来的第三方代码",
      "why": "开发者手动放置",
      "risk": "careful",
      "consequence": "项目可能跑不起来",
      "recover": "重新下载对应版本",
      "learn": "有些项目会改动里面的代码，别乱删",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r068",
      "match": {
        "type": "dir",
        "name": "Pods"
      },
      "title": "iOS 依赖",
      "what": "iOS 项目的第三方依赖",
      "why": "执行 pod install 时生成",
      "risk": "safe",
      "consequence": "要重新装",
      "recover": "执行 pod install",
      "learn": "只在 Mac 开发 iOS 时见到",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r069",
      "match": {
        "type": "dir",
        "name": "DerivedData"
      },
      "title": "Xcode 缓存",
      "what": "Xcode 编译出的中间文件和缓存",
      "why": "用 Xcode 编译时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次编译重建",
      "learn": "可能非常大",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r070",
      "match": {
        "type": "dir",
        "name": ".dart_tool"
      },
      "title": "Dart 工具缓存",
      "what": "Dart  Flutter 的工具缓存",
      "why": "运行工具时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新运行 pub get",
      "learn": "Flutter 项目常见",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r071",
      "match": {
        "type": "dir",
        "name": ".pub-cache"
      },
      "title": "Dart 包缓存",
      "what": "Dart 下载过的包",
      "why": "装依赖时生成",
      "risk": "safe",
      "consequence": "要重新下载",
      "recover": "执行 pub get",
      "learn": "体积不小",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r072",
      "match": {
        "type": "dir",
        "name": ".terraform"
      },
      "title": "基础设施状态",
      "what": "Terraform 记住的线上资源状态",
      "why": "执行 terraform 时生成",
      "risk": "careful",
      "consequence": "可能丢失线上资源记录",
      "recover": "不可恢复",
      "learn": "里面的状态文件很重要",
      "tags": [
        "开发",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r073",
      "match": {
        "type": "dir",
        "name": ".serverless"
      },
      "title": "部署缓存",
      "what": "Serverless 框架部署时的缓存",
      "why": "部署时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次部署重建",
      "learn": "不影响线上服务",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r074",
      "match": {
        "type": "dir",
        "name": ".angular"
      },
      "title": "框架缓存",
      "what": "Angular 的构建缓存",
      "why": "构建时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次构建重建",
      "learn": "加速用",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r075",
      "match": {
        "type": "dir",
        "name": ".expo"
      },
      "title": "框架缓存",
      "what": "Expo 项目的构建缓存",
      "why": "构建时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "下次构建重建",
      "learn": "加速用",
      "tags": [
        "开发",
        "可重建"
      ],
      "custom": false
    },
    {
      "id": "r076",
      "match": {
        "type": "ext",
        "name": ".log"
      },
      "title": "日志文件",
      "what": "软件把运行过程记下来的文本",
      "why": "软件运行时写",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "会自动生成新的",
      "learn": "排错时有用，平时可以清",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r077",
      "match": {
        "type": "ext",
        "name": ".tmp"
      },
      "title": "临时文件",
      "what": "软件干活用完就扔的中间文件",
      "why": "软件运行时写",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "软件会重建",
      "learn": "名字就是临时，可以删",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r078",
      "match": {
        "type": "ext",
        "name": ".temp"
      },
      "title": "临时文件",
      "what": "和 .tmp 一样是临时文件",
      "why": "软件运行时写",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "软件会重建",
      "learn": "确认软件没开着再删",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r079",
      "match": {
        "type": "ext",
        "name": ".bak"
      },
      "title": "备份文件",
      "what": "改动前留的旧版本",
      "why": "手动或软件自动备份",
      "risk": "careful",
      "consequence": "丢一份旧版本",
      "recover": "当前文件不受影响",
      "learn": "先确认新版本没问题再删",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r080",
      "match": {
        "type": "ext",
        "name": ".old"
      },
      "title": "旧版本文件",
      "what": "被换下来的老文件",
      "why": "更新或替换时生成",
      "risk": "careful",
      "consequence": "丢一份旧版本",
      "recover": "当前文件不受影响",
      "learn": "和 .bak 类似",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r081",
      "match": {
        "type": "ext",
        "name": ".orig"
      },
      "title": "原始文件",
      "what": "修改前的原始副本",
      "why": "工具修改文件时生成",
      "risk": "careful",
      "consequence": "丢一份原始版本",
      "recover": "不可恢复",
      "learn": "系统或工具改配置时常见",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r082",
      "match": {
        "type": "ext",
        "name": ".swp"
      },
      "title": "编辑暂存",
      "what": "编辑器开着文件时建的临时文件",
      "why": "编辑器打开文件时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "编辑器会重建",
      "learn": "对应文件没打开时才能删",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r083",
      "match": {
        "type": "ext",
        "name": ".swo"
      },
      "title": "编辑暂存",
      "what": "和 .swp 一样是编辑器暂存",
      "why": "编辑器打开文件时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "编辑器会重建",
      "learn": "先关掉编辑器再删",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r084",
      "match": {
        "type": "ext",
        "name": ".crdownload"
      },
      "title": "下载中的文件",
      "what": "浏览器还没下完的文件",
      "why": "下载过程中生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新下载",
      "learn": "文件没下完，删了很正常",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r085",
      "match": {
        "type": "ext",
        "name": ".part"
      },
      "title": "下载中的文件",
      "what": "下载工具还没下完的部分",
      "why": "下载过程中生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新下载",
      "learn": "下完会自动去掉这个后缀",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r086",
      "match": {
        "type": "ext",
        "name": ".download"
      },
      "title": "下载临时文件",
      "what": "下载工具用的临时文件",
      "why": "下载过程中生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "重新下载",
      "learn": "下载完成后一般会自动清理",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r087",
      "match": {
        "type": "ext",
        "name": ".exe"
      },
      "title": "可执行程序",
      "what": "Windows 上能双击运行的程序",
      "why": "安装或下载时得到",
      "risk": "keep",
      "consequence": "程序打不开",
      "recover": "重新下载安装",
      "learn": "别乱删，尤其别从系统目录删",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r088",
      "match": {
        "type": "ext",
        "name": ".msi"
      },
      "title": "安装程序",
      "what": "Windows 的标准安装包",
      "why": "下载软件时得到",
      "risk": "safe",
      "consequence": "安装包没了",
      "recover": "重新下载",
      "learn": "装完软件后安装包可以删",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r089",
      "match": {
        "type": "ext",
        "name": ".dmg"
      },
      "title": "苹果安装包",
      "what": "macOS 的安装光盘镜像",
      "why": "下载软件时得到",
      "risk": "safe",
      "consequence": "安装包没了",
      "recover": "重新下载",
      "learn": "Windows 上用不到",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r090",
      "match": {
        "type": "ext",
        "name": ".pkg"
      },
      "title": "安装包",
      "what": "macOS 或某些系统的安装包",
      "why": "下载软件时得到",
      "risk": "safe",
      "consequence": "安装包没了",
      "recover": "重新下载",
      "learn": "装完可以删",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r091",
      "match": {
        "type": "ext",
        "name": ".app"
      },
      "title": "苹果应用",
      "what": "macOS 上的应用程序",
      "why": "下载或安装时得到",
      "risk": "keep",
      "consequence": "应用打不开",
      "recover": "重新安装",
      "learn": "Windows 上一般是无关文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r092",
      "match": {
        "type": "ext",
        "name": ".zip"
      },
      "title": "压缩包",
      "what": "把多个文件打包成一个的文件",
      "why": "打包工具生成",
      "risk": "careful",
      "consequence": "里面的东西没了",
      "recover": "不可恢复",
      "learn": "删之前确认里面是什么",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r093",
      "match": {
        "type": "ext",
        "name": ".rar"
      },
      "title": "压缩包",
      "what": "一种常见压缩格式",
      "why": "压缩工具生成",
      "risk": "careful",
      "consequence": "里面的东西没了",
      "recover": "不可恢复",
      "learn": "需要解压工具才能打开",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r094",
      "match": {
        "type": "ext",
        "name": ".7z"
      },
      "title": "压缩包",
      "what": "压缩率较高的压缩格式",
      "why": "压缩工具生成",
      "risk": "careful",
      "consequence": "里面的东西没了",
      "recover": "不可恢复",
      "learn": "需要 7-Zip 才能打开",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r095",
      "match": {
        "type": "ext",
        "name": ".tar"
      },
      "title": "压缩包",
      "what": "Linux 常见的打包文件",
      "why": "打包工具生成",
      "risk": "careful",
      "consequence": "里面的东西没了",
      "recover": "不可恢复",
      "learn": "经常和 .gz 连着用",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r096",
      "match": {
        "type": "ext",
        "name": ".gz"
      },
      "title": "压缩文件",
      "what": "用 gzip 压缩的文件",
      "why": "压缩工具生成",
      "risk": "careful",
      "consequence": "里面的东西没了",
      "recover": "不可恢复",
      "learn": "常跟 .tar 一起出现",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r097",
      "match": {
        "type": "ext",
        "name": ".ico"
      },
      "title": "图标文件",
      "what": "Windows 用的小图标",
      "why": "设计或系统生成",
      "risk": "keep",
      "consequence": "图标变默认",
      "recover": "重新生成",
      "learn": "体积很小",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r098",
      "match": {
        "type": "ext",
        "name": ".png"
      },
      "title": "图片",
      "what": "常见图片格式，背景可以透明",
      "why": "截图或设计工具生成",
      "risk": "careful",
      "consequence": "图片没了",
      "recover": "不可恢复",
      "learn": "删之前看一眼",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r099",
      "match": {
        "type": "ext",
        "name": ".jpg"
      },
      "title": "图片",
      "what": "最常见的照片格式",
      "why": "拍照或下载得到",
      "risk": "careful",
      "consequence": "照片没了",
      "recover": "不可恢复",
      "learn": "压缩过，反复保存会失真",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r100",
      "match": {
        "type": "ext",
        "name": ".jpeg"
      },
      "title": "图片",
      "what": "和 .jpg 是同一种格式",
      "why": "拍照或下载得到",
      "risk": "careful",
      "consequence": "照片没了",
      "recover": "不可恢复",
      "learn": "只是后缀写法不同",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r101",
      "match": {
        "type": "ext",
        "name": ".gif"
      },
      "title": "动图",
      "what": "会动的图片",
      "why": "下载或截图得到",
      "risk": "careful",
      "consequence": "动图没了",
      "recover": "不可恢复",
      "learn": "体积通常不小",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r102",
      "match": {
        "type": "ext",
        "name": ".bmp"
      },
      "title": "图片",
      "what": "没压缩的原始图片",
      "why": "截图或转换得到",
      "risk": "careful",
      "consequence": "图片没了",
      "recover": "不可恢复",
      "learn": "体积很大",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r103",
      "match": {
        "type": "ext",
        "name": ".svg"
      },
      "title": "矢量图",
      "what": "放大也不糊的图形文件",
      "why": "设计工具生成",
      "risk": "keep",
      "consequence": "图形没了",
      "recover": "不可恢复",
      "learn": "本质是文本，可以改",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r104",
      "match": {
        "type": "ext",
        "name": ".webp"
      },
      "title": "图片",
      "what": "网页常用的省空间图片格式",
      "why": "下载或转换得到",
      "risk": "careful",
      "consequence": "图片没了",
      "recover": "不可恢复",
      "learn": "浏览器都支持",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r105",
      "match": {
        "type": "ext",
        "name": ".pdf"
      },
      "title": "文档",
      "what": "跨平台的最终版文档",
      "why": "导出或下载得到",
      "risk": "careful",
      "consequence": "文档没了",
      "recover": "不可恢复",
      "learn": "一般不能编辑",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r106",
      "match": {
        "type": "ext",
        "name": ".doc"
      },
      "title": "Word 文档",
      "what": "老版 Word 文档",
      "why": "办公软件生成",
      "risk": "careful",
      "consequence": "文档没了",
      "recover": "不可恢复",
      "learn": "新版是 .docx",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r107",
      "match": {
        "type": "ext",
        "name": ".docx"
      },
      "title": "Word 文档",
      "what": "现在常用的 Word 文档",
      "why": "办公软件生成",
      "risk": "careful",
      "consequence": "文档没了",
      "recover": "不可恢复",
      "learn": "别当普通文件删",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r108",
      "match": {
        "type": "ext",
        "name": ".xls"
      },
      "title": "Excel 表格",
      "what": "老版 Excel 表格",
      "why": "办公软件生成",
      "risk": "careful",
      "consequence": "表格没了",
      "recover": "不可恢复",
      "learn": "新版是 .xlsx",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r109",
      "match": {
        "type": "ext",
        "name": ".xlsx"
      },
      "title": "Excel 表格",
      "what": "现在常用的 Excel 表格",
      "why": "办公软件生成",
      "risk": "careful",
      "consequence": "表格没了",
      "recover": "不可恢复",
      "learn": "里面可能有重要数据",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r110",
      "match": {
        "type": "ext",
        "name": ".ppt"
      },
      "title": "幻灯片",
      "what": "老版 PPT",
      "why": "办公软件生成",
      "risk": "careful",
      "consequence": "幻灯片没了",
      "recover": "不可恢复",
      "learn": "新版是 .pptx",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r111",
      "match": {
        "type": "ext",
        "name": ".pptx"
      },
      "title": "幻灯片",
      "what": "现在常用的 PPT",
      "why": "办公软件生成",
      "risk": "careful",
      "consequence": "幻灯片没了",
      "recover": "不可恢复",
      "learn": "别乱删",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r112",
      "match": {
        "type": "ext",
        "name": ".txt"
      },
      "title": "纯文本",
      "what": "最普通的文字文件",
      "why": "手动创建或软件导出",
      "risk": "careful",
      "consequence": "内容没了",
      "recover": "不可恢复",
      "learn": "什么都能打开",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r113",
      "match": {
        "type": "ext",
        "name": ".md"
      },
      "title": "Markdown 文档",
      "what": "用简单符号排版的文字文档",
      "why": "手动编写",
      "risk": "careful",
      "consequence": "内容没了",
      "recover": "不可恢复",
      "learn": "很多软件用它写说明",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r114",
      "match": {
        "type": "ext",
        "name": ".csv"
      },
      "title": "表格数据",
      "what": "用逗号隔开的表格数据",
      "why": "导出工具生成",
      "risk": "careful",
      "consequence": "数据没了",
      "recover": "不可恢复",
      "learn": "Excel 能直接打开",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r115",
      "match": {
        "type": "ext",
        "name": ".json"
      },
      "title": "配置文件",
      "what": "现在最常用的配置格式",
      "why": "软件或开发者生成",
      "risk": "keep",
      "consequence": "软件可能读不到配置",
      "recover": "重新写一份",
      "learn": "删之前看清是什么",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r116",
      "match": {
        "type": "ext",
        "name": ".xml"
      },
      "title": "配置文件",
      "what": "标记语言的配置文件",
      "why": "软件生成",
      "risk": "keep",
      "consequence": "软件可能读不到配置",
      "recover": "重新写一份",
      "learn": "结构比较 verbose",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r117",
      "match": {
        "type": "ext",
        "name": ".yaml"
      },
      "title": "配置文件",
      "what": "人类比较好读的配置格式",
      "why": "软件或开发者生成",
      "risk": "keep",
      "consequence": "软件可能读不到配置",
      "recover": "重新写一份",
      "learn": "也常写成 .yml",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r118",
      "match": {
        "type": "ext",
        "name": ".yml"
      },
      "title": "配置文件",
      "what": "和 .yaml 是同一种格式",
      "why": "软件或开发者生成",
      "risk": "keep",
      "consequence": "软件可能读不到配置",
      "recover": "重新写一份",
      "learn": "只是后缀短一点",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r119",
      "match": {
        "type": "ext",
        "name": ".toml"
      },
      "title": "配置文件",
      "what": "简洁的配置格式",
      "why": "软件或开发者生成",
      "risk": "keep",
      "consequence": "软件可能读不到配置",
      "recover": "重新写一份",
      "learn": "Rust 和 Python 项目常见",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r120",
      "match": {
        "type": "ext",
        "name": ".ini"
      },
      "title": "配置文件",
      "what": "老式但还在广泛使用的配置",
      "why": "软件生成",
      "risk": "keep",
      "consequence": "软件设置丢失",
      "recover": "重新设置",
      "learn": "Windows 软件很常见",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r121",
      "match": {
        "type": "ext",
        "name": ".cfg"
      },
      "title": "配置文件",
      "what": "通用的配置缩写",
      "why": "软件生成",
      "risk": "keep",
      "consequence": "软件设置丢失",
      "recover": "重新设置",
      "learn": "要看具体内容",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r122",
      "match": {
        "type": "ext",
        "name": ".conf"
      },
      "title": "配置文件",
      "what": "通用的配置缩写",
      "why": "软件生成",
      "risk": "keep",
      "consequence": "软件设置丢失",
      "recover": "重新设置",
      "learn": "要看具体内容",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r123",
      "match": {
        "type": "ext",
        "name": ".js"
      },
      "title": "JavaScript 代码",
      "what": "网页和 Node 项目用的代码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r124",
      "match": {
        "type": "ext",
        "name": ".ts"
      },
      "title": "TypeScript 代码",
      "what": "带类型检查的 JavaScript",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r125",
      "match": {
        "type": "ext",
        "name": ".jsx"
      },
      "title": "界面代码",
      "what": "React 用的写界面的代码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r126",
      "match": {
        "type": "ext",
        "name": ".tsx"
      },
      "title": "界面代码",
      "what": "React 加 TypeScript 的代码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r127",
      "match": {
        "type": "ext",
        "name": ".css"
      },
      "title": "样式文件",
      "what": "决定网页长什么样",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "页面样式没了",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r128",
      "match": {
        "type": "ext",
        "name": ".scss"
      },
      "title": "样式文件",
      "what": "更好写的 CSS",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "页面样式没了",
      "recover": "不可恢复",
      "learn": "要编译成 CSS",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r129",
      "match": {
        "type": "ext",
        "name": ".html"
      },
      "title": "网页文件",
      "what": "浏览器打开的页面",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "页面没了",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r130",
      "match": {
        "type": "ext",
        "name": ".htm"
      },
      "title": "网页文件",
      "what": "和 .html 一样",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "页面没了",
      "recover": "不可恢复",
      "learn": "老式后缀",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r131",
      "match": {
        "type": "ext",
        "name": ".py"
      },
      "title": "Python 代码",
      "what": "Python 项目的源码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r132",
      "match": {
        "type": "ext",
        "name": ".java"
      },
      "title": "Java 代码",
      "what": "Java 项目的源码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r133",
      "match": {
        "type": "ext",
        "name": ".c"
      },
      "title": "C 语言代码",
      "what": "底层程序源码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r134",
      "match": {
        "type": "ext",
        "name": ".cpp"
      },
      "title": "C++ 代码",
      "what": "底层程序源码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r135",
      "match": {
        "type": "ext",
        "name": ".h"
      },
      "title": "C 语言头文件",
      "what": "放声明的源码文件",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r136",
      "match": {
        "type": "ext",
        "name": ".hpp"
      },
      "title": "C++ 头文件",
      "what": "放声明的源码文件",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r137",
      "match": {
        "type": "ext",
        "name": ".cs"
      },
      "title": "C# 代码",
      "what": "微软系项目的源码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r138",
      "match": {
        "type": "ext",
        "name": ".go"
      },
      "title": "Go 代码",
      "what": "Go 语言源码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r139",
      "match": {
        "type": "ext",
        "name": ".rs"
      },
      "title": "Rust 代码",
      "what": "Rust 语言源码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r140",
      "match": {
        "type": "ext",
        "name": ".rb"
      },
      "title": "Ruby 代码",
      "what": "Ruby 语言源码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r141",
      "match": {
        "type": "ext",
        "name": ".php"
      },
      "title": "PHP 代码",
      "what": "网站后端代码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "代码丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r142",
      "match": {
        "type": "ext",
        "name": ".sh"
      },
      "title": "Shell 脚本",
      "what": "Linux 下的一串命令",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "脚本丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r143",
      "match": {
        "type": "ext",
        "name": ".bat"
      },
      "title": "批处理脚本",
      "what": "Windows 下的一串命令",
      "why": "手动或开发者编写",
      "risk": "keep",
      "consequence": "脚本丢失",
      "recover": "不可恢复",
      "learn": "双击能运行",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r144",
      "match": {
        "type": "ext",
        "name": ".ps1"
      },
      "title": "PowerShell 脚本",
      "what": "Windows 下更强的命令脚本",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "脚本丢失",
      "recover": "不可恢复",
      "learn": "源码文件",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r145",
      "match": {
        "type": "ext",
        "name": ".sql"
      },
      "title": "数据库脚本",
      "what": "建表和查数据的语句",
      "why": "开发者或工具生成",
      "risk": "keep",
      "consequence": "脚本丢失",
      "recover": "不可恢复",
      "learn": "可能含重要数据操作",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r146",
      "match": {
        "type": "ext",
        "name": ".db"
      },
      "title": "数据库文件",
      "what": "存着结构化数据",
      "why": "数据库软件生成",
      "risk": "keep",
      "consequence": "数据全部丢失",
      "recover": "不可恢复",
      "learn": "别当普通文件删",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r147",
      "match": {
        "type": "ext",
        "name": ".sqlite"
      },
      "title": "数据库文件",
      "what": "轻量数据库的存盘文件",
      "why": "软件生成",
      "risk": "keep",
      "consequence": "数据全部丢失",
      "recover": "不可恢复",
      "learn": "很多软件都用它存数据",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r148",
      "match": {
        "type": "ext",
        "name": ".dll"
      },
      "title": "动态链接库",
      "what": "Windows 程序共用的功能代码",
      "why": "装软件时生成",
      "risk": "keep",
      "consequence": "相关软件打不开",
      "recover": "重新安装软件",
      "learn": "别删，也别从系统目录删",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r149",
      "match": {
        "type": "ext",
        "name": ".so"
      },
      "title": "动态链接库",
      "what": "Linux 下的共用功能代码",
      "why": "装软件时生成",
      "risk": "keep",
      "consequence": "相关软件打不开",
      "recover": "重新安装",
      "learn": "Windows 上少见",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r150",
      "match": {
        "type": "ext",
        "name": ".dylib"
      },
      "title": "动态链接库",
      "what": "macOS 下的共用功能代码",
      "why": "装软件时生成",
      "risk": "keep",
      "consequence": "相关软件打不开",
      "recover": "重新安装",
      "learn": "Windows 上少见",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r151",
      "match": {
        "type": "ext",
        "name": ".sys"
      },
      "title": "系统驱动",
      "what": "硬件和系统的桥梁",
      "why": "装驱动时生成",
      "risk": "keep",
      "consequence": "硬件可能不能用",
      "recover": "重装驱动",
      "learn": "绝对别动",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r152",
      "match": {
        "type": "ext",
        "name": ".drv"
      },
      "title": "驱动程序",
      "what": "老式驱动文件",
      "why": "装驱动时生成",
      "risk": "keep",
      "consequence": "硬件可能不能用",
      "recover": "重装驱动",
      "learn": "绝对别动",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r153",
      "match": {
        "type": "ext",
        "name": ".ttf"
      },
      "title": "字体文件",
      "what": "TrueType 字体",
      "why": "安装字体时得到",
      "risk": "keep",
      "consequence": "字体显示不出来",
      "recover": "重新安装字体",
      "learn": "体积不大",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r154",
      "match": {
        "type": "ext",
        "name": ".otf"
      },
      "title": "字体文件",
      "what": "OpenType 字体",
      "why": "安装字体时得到",
      "risk": "keep",
      "consequence": "字体显示不出来",
      "recover": "重新安装字体",
      "learn": "体积不大",
      "tags": [
        "文件",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r155",
      "match": {
        "type": "ext",
        "name": ".woff"
      },
      "title": "网页字体",
      "what": "给网页用的压缩字体",
      "why": "网页加载时得到",
      "risk": "safe",
      "consequence": "网页字体变样",
      "recover": "重新加载",
      "learn": "在缓存里见到时可以清",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r156",
      "match": {
        "type": "ext",
        "name": ".woff2"
      },
      "title": "网页字体",
      "what": "压缩率更高的网页字体",
      "why": "网页加载时得到",
      "risk": "safe",
      "consequence": "网页字体变样",
      "recover": "重新加载",
      "learn": "在缓存里见到时可以清",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r157",
      "match": {
        "type": "ext",
        "name": ".mp4"
      },
      "title": "视频",
      "what": "常见视频文件",
      "why": "下载或录制得到",
      "risk": "careful",
      "consequence": "视频没了",
      "recover": "不可恢复",
      "learn": "体积通常很大",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r158",
      "match": {
        "type": "ext",
        "name": ".mp3"
      },
      "title": "音频",
      "what": "常见音乐文件",
      "why": "下载或转换得到",
      "risk": "careful",
      "consequence": "音乐没了",
      "recover": "不可恢复",
      "learn": "别误删",
      "tags": [
        "文件",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r159",
      "match": {
        "type": "ext",
        "name": ".lnk"
      },
      "title": "快捷方式",
      "what": "指向另一个程序或文件的小文件",
      "why": "创建快捷方式时生成",
      "risk": "safe",
      "consequence": "图标没了",
      "recover": "重新创建",
      "learn": "只删快捷方式不会删掉真正的程序",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r160",
      "match": {
        "type": "ext",
        "name": ".url"
      },
      "title": "网址快捷方式",
      "what": "双击打开网址的小文件",
      "why": "手动创建",
      "risk": "safe",
      "consequence": "图标没了",
      "recover": "重新创建",
      "learn": "桌面上的软件入口常是这种",
      "tags": [
        "文件",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r161",
      "match": {
        "type": "file",
        "name": ".env"
      },
      "title": "环境配置",
      "what": "存密钥和密码等敏感配置",
      "why": "开发者手动创建",
      "risk": "keep",
      "consequence": "软件连不上服务",
      "recover": "重新申请密钥并填回",
      "learn": "绝对不能发给别人，也不能删",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r162",
      "match": {
        "type": "file",
        "name": ".env.local"
      },
      "title": "本地环境配置",
      "what": "你自己机器上的私有配置",
      "why": "开发者手动创建",
      "risk": "keep",
      "consequence": "软件连不上服务",
      "recover": "重新填一份",
      "learn": "不进版本库，删了要自己重建",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r163",
      "match": {
        "type": "file",
        "name": ".env.example"
      },
      "title": "配置样例",
      "what": "告诉别人要填哪些配置项",
      "why": "开发者手动创建",
      "risk": "careful",
      "consequence": "别人不知道怎么配置",
      "recover": "重新写一份",
      "learn": "里面一般是空的示例值",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r164",
      "match": {
        "type": "file",
        "name": "package.json"
      },
      "title": "项目说明书",
      "what": "记着项目名字、版本和用了哪些依赖",
      "why": "创建项目时生成",
      "risk": "keep",
      "consequence": "项目命令和依赖信息全丢",
      "recover": "不可恢复",
      "learn": "这是项目的身份证",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r165",
      "match": {
        "type": "file",
        "name": "package-lock.json"
      },
      "title": "依赖锁文件",
      "what": "精确记着每个依赖的版本",
      "why": "安装依赖时生成",
      "risk": "keep",
      "consequence": "依赖版本可能变",
      "recover": "重新生成但版本会漂",
      "learn": "提交给别人能保证大家装的一样",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r166",
      "match": {
        "type": "file",
        "name": "pnpm-lock.yaml"
      },
      "title": "依赖锁文件",
      "what": "pnpm 记的依赖版本",
      "why": "安装依赖时生成",
      "risk": "keep",
      "consequence": "依赖版本可能变",
      "recover": "重新生成但版本会漂",
      "learn": "和 package-lock 是一回事",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r167",
      "match": {
        "type": "file",
        "name": "yarn.lock"
      },
      "title": "依赖锁文件",
      "what": "Yarn 记的依赖版本",
      "why": "安装依赖时生成",
      "risk": "keep",
      "consequence": "依赖版本可能变",
      "recover": "重新生成但版本会漂",
      "learn": "和 package-lock 是一回事",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r168",
      "match": {
        "type": "file",
        "name": "tsconfig.json"
      },
      "title": "TypeScript 配置",
      "what": "告诉编译器怎么编译代码",
      "why": "创建项目时生成",
      "risk": "keep",
      "consequence": "编译报错",
      "recover": "重新写配置",
      "learn": "删了项目可能直接跑不起来",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r169",
      "match": {
        "type": "file",
        "name": "vite.config.js"
      },
      "title": "构建工具配置",
      "what": "Vite 这个工具的设置",
      "why": "开发者创建",
      "risk": "keep",
      "consequence": "构建行为变了",
      "recover": "重新写",
      "learn": "前端项目常见",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r170",
      "match": {
        "type": "file",
        "name": "webpack.config.js"
      },
      "title": "构建工具配置",
      "what": "Webpack 的设置",
      "why": "开发者创建",
      "risk": "keep",
      "consequence": "构建行为变了",
      "recover": "重新写",
      "learn": "老项目常见",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r171",
      "match": {
        "type": "file",
        "name": ".gitignore"
      },
      "title": "忽略清单",
      "what": "告诉 git 哪些文件不要管",
      "why": "开发者创建",
      "risk": "keep",
      "consequence": "一堆临时文件会被误记",
      "recover": "重新写",
      "learn": "你现在就靠它挡住 .bak",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r172",
      "match": {
        "type": "file",
        "name": ".gitattributes"
      },
      "title": "git 属性配置",
      "what": "告诉 git 怎么处理换行和二进制",
      "why": "开发者创建",
      "risk": "careful",
      "consequence": "换行可能乱",
      "recover": "重新写",
      "learn": "影响不大但别乱删",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r173",
      "match": {
        "type": "file",
        "name": ".editorconfig"
      },
      "title": "编辑器统一配置",
      "what": "让不同编辑器格式一致",
      "why": "开发者创建",
      "risk": "careful",
      "consequence": "代码格式不统一",
      "recover": "重新写",
      "learn": "团队协作时有用",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r174",
      "match": {
        "type": "file",
        "name": ".npmrc"
      },
      "title": "npm 配置",
      "what": "包管理器的设置",
      "why": "手动创建",
      "risk": "keep",
      "consequence": "装包可能失败",
      "recover": "重新写",
      "learn": "可能含私有源地址",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r175",
      "match": {
        "type": "file",
        "name": ".nvmrc"
      },
      "title": "Node 版本声明",
      "what": "告诉别人这个项目用哪个 Node 版本",
      "why": "开发者创建",
      "risk": "careful",
      "consequence": "可能用错版本",
      "recover": "重新写",
      "learn": "很小",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r176",
      "match": {
        "type": "file",
        "name": ".eslintrc"
      },
      "title": "代码检查配置",
      "what": "代码风格检查规则",
      "why": "开发者创建",
      "risk": "careful",
      "consequence": "检查规则没了",
      "recover": "重新写",
      "learn": "以 . 开头的文件容易看不见",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r177",
      "match": {
        "type": "file",
        "name": ".prettierrc"
      },
      "title": "格式化配置",
      "what": "代码自动排版规则",
      "why": "开发者创建",
      "risk": "careful",
      "consequence": "排版风格变了",
      "recover": "重新写",
      "learn": "很小",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r178",
      "match": {
        "type": "file",
        "name": "README.md"
      },
      "title": "项目说明",
      "what": "告诉别人这项目是什么怎么用",
      "why": "开发者编写",
      "risk": "careful",
      "consequence": "说明没了",
      "recover": "不可恢复",
      "learn": "别当普通 md 删",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r179",
      "match": {
        "type": "file",
        "name": "LICENSE"
      },
      "title": "授权声明",
      "what": "说明别人能不能用你的代码",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "授权信息丢失",
      "recover": "不可恢复",
      "learn": "涉及法律，别删",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r180",
      "match": {
        "type": "file",
        "name": "CHANGELOG.md"
      },
      "title": "更新记录",
      "what": "记着每个版本改了什么",
      "why": "开发者编写",
      "risk": "careful",
      "consequence": "历史记录没了",
      "recover": "不可恢复",
      "learn": "对软件维护有用",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r181",
      "match": {
        "type": "file",
        "name": "Dockerfile"
      },
      "title": "容器构建说明",
      "what": "告诉 Docker 怎么打包环境",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "装不出一样的环境",
      "recover": "不可恢复",
      "learn": "后端项目常见",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r182",
      "match": {
        "type": "file",
        "name": "docker-compose.yml"
      },
      "title": "多容器配置",
      "what": "一次启动好几个服务",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "服务起不来",
      "recover": "不可恢复",
      "learn": "后端项目常见",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r183",
      "match": {
        "type": "file",
        "name": "Makefile"
      },
      "title": "命令清单",
      "what": "把常用命令缩写成短命令",
      "why": "开发者编写",
      "risk": "careful",
      "consequence": "快捷命令没了",
      "recover": "重新写",
      "learn": "老项目常见",
      "tags": [
        "配置",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r184",
      "match": {
        "type": "file",
        "name": "requirements.txt"
      },
      "title": "Python 依赖清单",
      "what": "列出 Python 项目要装的包",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "环境装不起来",
      "recover": "重新写",
      "learn": "Python 项目必备",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r185",
      "match": {
        "type": "file",
        "name": "pyproject.toml"
      },
      "title": "Python 项目配置",
      "what": "Python 项目的总配置",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "项目配置丢失",
      "recover": "不可恢复",
      "learn": "新 Python 项目的核心文件",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r186",
      "match": {
        "type": "file",
        "name": "Cargo.toml"
      },
      "title": "Rust 项目配置",
      "what": "Rust 项目的依赖和说明",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "项目配置丢失",
      "recover": "不可恢复",
      "learn": "Rust 项目必备",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r187",
      "match": {
        "type": "file",
        "name": "go.mod"
      },
      "title": "Go 项目配置",
      "what": "Go 项目的依赖和模块名",
      "why": "开发者编写",
      "risk": "keep",
      "consequence": "项目配置丢失",
      "recover": "不可恢复",
      "learn": "Go 项目必备",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r188",
      "match": {
        "type": "file",
        "name": "hosts"
      },
      "title": "网址指向表",
      "what": "手动指定某个网址去哪台机器",
      "why": "系统或手动修改",
      "risk": "keep",
      "consequence": "某些网站打不开",
      "recover": "重新编辑",
      "learn": "改它需要管理员权限",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r189",
      "match": {
        "type": "file",
        "name": ".htaccess"
      },
      "title": "网站配置",
      "what": "Apache 服务器的设置",
      "why": "服务器上的文件",
      "risk": "keep",
      "consequence": "网站规则失效",
      "recover": "重新写",
      "learn": "本地开发少见",
      "tags": [
        "配置",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r190",
      "match": {
        "type": "file",
        "name": "Thumbs.db"
      },
      "title": "缩略图缓存",
      "what": "Windows 记住文件夹里图片的预览",
      "why": "系统自动生成",
      "risk": "safe",
      "consequence": "预览要重新生成",
      "recover": "自动重建",
      "learn": "可以清，省不了多少",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r191",
      "match": {
        "type": "file",
        "name": ".DS_Store"
      },
      "title": "Mac 文件夹设置",
      "what": "macOS 记住文件夹怎么显示",
      "why": "Mac 系统生成",
      "risk": "safe",
      "consequence": "文件夹显示方式变默认",
      "recover": "自动重建",
      "learn": "Windows 上见到一般是拷来的多余文件",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r192",
      "match": {
        "type": "dir",
        "name": "Cache"
      },
      "title": "缓存目录",
      "what": "软件放临时加速文件的地方",
      "why": "软件运行时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "会自动重建",
      "learn": "看到 Cache 基本都能清",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r193",
      "match": {
        "type": "dir",
        "name": "Code Cache"
      },
      "title": "代码缓存",
      "what": "浏览器或编辑器记住的编译结果",
      "why": "软件运行时生成",
      "risk": "safe",
      "consequence": "第一次打开稍慢",
      "recover": "自动重建",
      "learn": "清完下次会重新生成",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r194",
      "match": {
        "type": "dir",
        "name": "GPUCache"
      },
      "title": "显卡缓存",
      "what": "软件把图形结果存起来加速",
      "why": "软件运行时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "自动重建",
      "learn": "对普通用户没用",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r195",
      "match": {
        "type": "dir",
        "name": "Service Worker"
      },
      "title": "网页离线缓存",
      "what": "网页存下来以便离线打开",
      "why": "浏览器访问网站时生成",
      "risk": "safe",
      "consequence": "网页离线打不开",
      "recover": "联网访问后重建",
      "learn": "可以清",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r196",
      "match": {
        "type": "dir",
        "name": "IndexedDB"
      },
      "title": "网页数据库",
      "what": "网站存在你电脑上的数据",
      "why": "浏览器访问网站时生成",
      "risk": "careful",
      "consequence": "网站本地数据丢失",
      "recover": "不可恢复",
      "learn": "删了可能要重新登录",
      "tags": [
        "缓存",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r197",
      "match": {
        "type": "dir",
        "name": "Local Storage"
      },
      "title": "网页本地存储",
      "what": "网站存的小量数据",
      "why": "浏览器访问网站时生成",
      "risk": "careful",
      "consequence": "网站设置丢失",
      "recover": "不可恢复",
      "learn": "清浏览器数据时会一起清",
      "tags": [
        "缓存",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r198",
      "match": {
        "type": "dir",
        "name": "Session Storage"
      },
      "title": "网页会话存储",
      "what": "只在这次访问有效的数据",
      "why": "浏览器打开网站时生成",
      "risk": "safe",
      "consequence": "关掉网页就没了",
      "recover": "不需要恢复",
      "learn": "临时性质",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r199",
      "match": {
        "type": "dir",
        "name": "Crashpad"
      },
      "title": "崩溃上报缓存",
      "what": "程序崩溃时准备发给厂家的记录",
      "why": "程序崩溃时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "自动重建",
      "learn": "和隐私有关，清了也好",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r200",
      "match": {
        "type": "dir",
        "name": "Crash Reports"
      },
      "title": "崩溃报告",
      "what": "程序崩溃的详细记录",
      "why": "程序崩溃时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "自动重建",
      "learn": "对普通用户没用",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r201",
      "match": {
        "type": "dir",
        "name": "logs"
      },
      "title": "日志目录",
      "what": "软件记下的运行过程",
      "why": "软件运行时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "自动重建",
      "learn": "排错时有用，平时可以清",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r202",
      "match": {
        "type": "file",
        "name": "desktop.ini"
      },
      "title": "文件夹配置",
      "what": "Windows 记住文件夹图标和描述",
      "why": "系统自动生成",
      "risk": "keep",
      "consequence": "文件夹显示变默认",
      "recover": "自动重建",
      "learn": "隐藏文件，只有显示隐藏文件才看得见",
      "tags": [
        "缓存",
        "勿动"
      ],
      "custom": false
    },
    {
      "id": "r203",
      "match": {
        "type": "file",
        "name": "~$"
      },
      "title": "Office 临时文件",
      "what": "Word Excel 开着时建的锁文件",
      "why": "打开文档时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "关掉文档后自动消失",
      "learn": "看到它说明文档可能还开着",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r204",
      "match": {
        "type": "file",
        "name": ".~lock"
      },
      "title": "办公软件锁文件",
      "what": "LibreOffice 开着文档时的标记",
      "why": "打开文档时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "关掉文档后消失",
      "learn": "别在文档开着时删",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r205",
      "match": {
        "type": "file",
        "name": ".swp"
      },
      "title": "编辑暂存",
      "what": "编辑器开着文件时建的临时文件",
      "why": "编辑器打开时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "编辑器会重建",
      "learn": "先关掉编辑器",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r206",
      "match": {
        "type": "file",
        "name": ".swo"
      },
      "title": "编辑暂存",
      "what": "和 .swp 一样",
      "why": "编辑器打开时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "编辑器会重建",
      "learn": "先关掉编辑器",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r207",
      "match": {
        "type": "file",
        "name": ".tmp"
      },
      "title": "临时文件",
      "what": "软件干活用完就扔的文件",
      "why": "软件运行时生成",
      "risk": "safe",
      "consequence": "没影响",
      "recover": "软件会重建",
      "learn": "可以清",
      "tags": [
        "缓存",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r208",
      "match": {
        "type": "file",
        "name": ".bak"
      },
      "title": "备份文件",
      "what": "改动前留的旧版本",
      "why": "手动或软件备份",
      "risk": "careful",
      "consequence": "丢一份旧版本",
      "recover": "当前文件不受影响",
      "learn": "确认新版没问题再删",
      "tags": [
        "缓存",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r209",
      "match": {
        "type": "file",
        "name": ".old"
      },
      "title": "旧文件",
      "what": "被换下来的老版本",
      "why": "更新时生成",
      "risk": "careful",
      "consequence": "丢一份旧版本",
      "recover": "当前文件不受影响",
      "learn": "和 .bak 类似",
      "tags": [
        "缓存",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r210",
      "match": {
        "type": "dir",
        "name": "下载"
      },
      "title": "下载文件夹",
      "what": "浏览器和软件默认把文件放这里",
      "why": "浏览器下载时生成",
      "risk": "careful",
      "consequence": "下载的东西没了",
      "recover": "不可恢复",
      "learn": "里面常混着安装包和重要文件",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r211",
      "match": {
        "type": "dir",
        "name": "桌面"
      },
      "title": "桌面文件夹",
      "what": "桌面上看到的文件都存在这里",
      "why": "系统自动生成",
      "risk": "careful",
      "consequence": "桌面文件没了",
      "recover": "不可恢复",
      "learn": "别对整个目录动手",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r212",
      "match": {
        "type": "dir",
        "name": "文档"
      },
      "title": "文档文件夹",
      "what": "系统自带的放文档位置",
      "why": "系统自动生成",
      "risk": "careful",
      "consequence": "文档没了",
      "recover": "不可恢复",
      "learn": "很多人把重要东西放这里",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r213",
      "match": {
        "type": "dir",
        "name": "图片"
      },
      "title": "图片文件夹",
      "what": "系统自带的放图片位置",
      "why": "系统自动生成",
      "risk": "careful",
      "consequence": "照片没了",
      "recover": "不可恢复",
      "learn": "别批量删",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r214",
      "match": {
        "type": "dir",
        "name": "音乐"
      },
      "title": "音乐文件夹",
      "what": "系统自带的放音乐位置",
      "why": "系统自动生成",
      "risk": "careful",
      "consequence": "音乐没了",
      "recover": "不可恢复",
      "learn": "别批量删",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r215",
      "match": {
        "type": "dir",
        "name": "视频"
      },
      "title": "视频文件夹",
      "what": "系统自带的放视频位置",
      "why": "系统自动生成",
      "risk": "careful",
      "consequence": "视频没了",
      "recover": "不可恢复",
      "learn": "体积通常很大",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r216",
      "match": {
        "type": "dir",
        "name": "安装包目录"
      },
      "title": "软件安装包",
      "what": "你下载的安装程序集中放的地方",
      "why": "手动整理",
      "risk": "safe",
      "consequence": "安装包没了",
      "recover": "重新下载",
      "learn": "装完的软件不受影响",
      "tags": [
        "其他",
        "可清理"
      ],
      "custom": false
    },
    {
      "id": "r217",
      "match": {
        "type": "dir",
        "name": "游戏存档"
      },
      "title": "游戏进度",
      "what": "游戏存在本机的存档",
      "why": "玩游戏时生成",
      "risk": "careful",
      "consequence": "游戏进度丢失",
      "recover": "多数不可恢复",
      "learn": "别和游戏缓存一起删",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r218",
      "match": {
        "type": "dir",
        "name": "备份目录"
      },
      "title": "按日期的备份",
      "what": "改动前按日期存的旧版本",
      "why": "手动或工具生成",
      "risk": "careful",
      "consequence": "丢历史版本",
      "recover": "当前文件不受影响",
      "learn": "确认当前版本稳定再清",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    },
    {
      "id": "r219",
      "match": {
        "type": "dir",
        "name": "输出报告"
      },
      "title": "导出的报告",
      "what": "软件生成的结果文件",
      "why": "导出时生成",
      "risk": "careful",
      "consequence": "报告没了",
      "recover": "重新导出",
      "learn": "可能很重要",
      "tags": [
        "其他",
        "谨慎"
      ],
      "custom": false
    }
  ],
  "scanSettings": {
    "hasCleanTool": true,
    "devCleanEnabled": false,
    "devPassword": "probe-dev-2026",
    "excludeDirs": [],
    "riskLabels": {
      "safe": "可安全删除",
      "careful": "谨慎",
      "keep": "别动",
      "unknown": "未识别"
    },
    "riskDesc": {
      "safe": "纯缓存或依赖，能自动重建，删了不影响使用",
      "careful": "删了会丢内容，但不影响系统运行",
      "keep": "系统或项目必需，动了会出问题",
      "unknown": "规则库里没有这条，Probe 不随便下结论"
    }
  },
  "skillHub": {
    "root": ""
  },
  "skillNotes": {},
  "scanRev": 12,
  "software": [],
  "skills": []
};
