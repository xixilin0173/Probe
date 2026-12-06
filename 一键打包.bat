@echo off
chcp 65001 >nul
title Probe - 一键打包
cd /d "D:\DevTools\Probe\app"

echo ============================================
echo   Probe - 一键打包成 exe
echo ============================================
echo.
echo  [1/3] 准备环境（D盘缓存、镜像、工具路径）
echo.

set "TEMP=D:\DevTools\Temp"
set "TMP=D:\DevTools\Temp"
set "PATH=D:\DevTools\Cache\npm-global;D:\DevTools\Probe\app\node_modules\.pnpm\7zip-bin@5.2.0\node_modules\7zip-bin\win\x64;%PATH%"
set "ELECTRON_BUILDER_CACHE=D:\DevTools\Cache\eb-cache2"
set "ELECTRON_CACHE=D:\DevTools\Cache\electron-cache"
set "ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/"
set "ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/"
set "npm_config_registry=https://registry.npmmirror.com"
rem 清掉 WorkBuddy 注入的变量，否则 Electron 会以纯 Node 模式运行
set "ELECTRON_RUN_AS_NODE="
set "NODE_OPTIONS="

echo  [2/3] 开始打包（约30秒）
echo.
call pnpm run dist
if errorlevel 1 (
    echo.
    echo [失败] 打包出错，请把上面的红色信息发给助手。
    pause
    exit /b 1
)

echo.
echo  [3/3] 完成！产物在：
echo    D:\DevTools\Probe\app\dist\
echo.
echo   - Probe Setup 1.0.1.exe  （安装包）
echo   - Probe-绿色版-1.0.1.exe  （免安装，双击即用）
echo.
pause
