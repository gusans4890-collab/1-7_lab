@echo off
cd /d "%~dp0"
start "" http://localhost:5050/human2050/
node server.mjs
