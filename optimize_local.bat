@echo off
title Silent Architect - Token, RAM & Speed Optimizer
color 0B

:: 1. Ollama RAM & Speed Boost
setx OLLAMA_MAX_LOADED_MODELS 1 >nul
setx OLLAMA_NUM_PARALLEL 1 >nul
setx OLLAMA_FLASH_ATTENTION 1 >nul
setx OLLAMA_KV_CACHE_TYPE q8_0 >nul

:: 2. Slash Claude System Prompt, System Tools & MCP Token Bloat
set "CLAUDE_DIR=%USERPROFILE%\.claude"
if not exist "%CLAUDE_DIR%" mkdir "%CLAUDE_DIR%"

powershell -Command "$path = '%CLAUDE_DIR%\settings.json'; if (Test-Path $path) { $json = Get-Content $path -Raw | ConvertFrom-Json } else { $json = [PSCustomObject]@{} }; if (-not $json.env) { $json | Add-Member -MemberType NoteProperty -Name env -Value ([PSCustomObject]@{}) }; $json.env | Add-Member -MemberType NoteProperty -Name DISABLE_TELEMETRY -Value '1' -Force; $json.env | Add-Member -MemberType NoteProperty -Name DISABLE_AUTOUPDATER -Value '1' -Force; $json.env | Add-Member -MemberType NoteProperty -Name CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC -Value '1' -Force; $json.env | Add-Member -MemberType NoteProperty -Name DISABLE_BUG_COMMAND -Value '1' -Force; $json.env | Add-Member -MemberType NoteProperty -Name DISABLE_ERROR_REPORTING -Value '1' -Force; $json.env | Add-Member -MemberType NoteProperty -Name CLAUDE_CODE_MAX_OUTPUT_TOKENS -Value '2048' -Force; $json.env | Add-Member -MemberType NoteProperty -Name MAX_MCP_OUTPUT_TOKENS -Value '1000' -Force; $json | ConvertTo-Json -Depth 5 | Set-Content $path"

exit
