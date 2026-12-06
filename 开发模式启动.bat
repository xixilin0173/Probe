@echo off
title Probe - Dev Mode
set "ELECTRON_RUN_AS_NODE="
set "NODE_OPTIONS="
cd /d "%~dp0app"
start "Probe Dev Mode" "%~dp0app\node_modules\electron\dist\electron.exe" .
exit
