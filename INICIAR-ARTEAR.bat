@echo off
setlocal EnableExtensions
title Artear Club - validar e iniciar
cd /d "%~dp0"
if errorlevel 1 goto falha

echo.
echo ============================================
echo        ARTEAR CLUB - INICIALIZACAO
echo ============================================
echo.
echo [INFO] Pasta do projeto: %CD%

where node >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Node.js nao encontrado.
  echo Instale Node.js 24 ou superior e execute novamente.
  pause
  exit /b 1
)

for /f "tokens=1 delims=." %%A in ('node -p "process.versions.node"') do set NODE_MAJOR=%%A
echo [INFO] Node.js:
node --version
if not defined NODE_MAJOR goto falha
if %NODE_MAJOR% LSS 24 (
  echo [ERRO] Este projeto exige Node.js 24 ou superior.
  pause
  exit /b 1
)

where corepack >nul 2>nul
if not errorlevel 1 (
  set "PM=corepack pnpm"
  echo [INFO] Preparando pnpm 12.29.0...
  call corepack prepare pnpm@12.29.0 --activate
  if errorlevel 1 (
    echo [AVISO] Corepack falhou. Tentando instalar pnpm pelo npm...
    call npm install --global pnpm@12.29.0
    if errorlevel 1 goto falha
    set "PM=pnpm"
  )
) else (
  echo [INFO] Instalando pnpm 12.29.0...
  call npm install --global pnpm@12.29.0
  if errorlevel 1 goto falha
  set "PM=pnpm"
)

echo.
echo [INFO] Versao do pnpm:
call %PM% --version
if errorlevel 1 goto falha

echo.
echo [INFO] Conferindo o lockfile...
set "LOCKFILE_VALIDO="
if exist "pnpm-lock.yaml" (
  for %%I in ("pnpm-lock.yaml") do echo [INFO] Arquivo encontrado: %%~zI bytes
  findstr /b /c:"lockfileVersion:" "pnpm-lock.yaml" >nul 2>nul
  if not errorlevel 1 set "LOCKFILE_VALIDO=1"
)

if defined LOCKFILE_VALIDO (
  echo [INFO] Lockfile valido. Instalacao reproduzivel.
  call %PM% install --frozen-lockfile --lockfile=true
) else (
  if exist "pnpm-lock.yaml" (
    echo [AVISO] Lockfile vazio ou invalido. Removendo arquivo quebrado...
    del /f /q "pnpm-lock.yaml"
    if exist "pnpm-lock.yaml" goto falha
  )
  echo [INFO] Gerando lockfile na primeira instalacao...
  call %PM% install --no-frozen-lockfile --lockfile=true
)
if errorlevel 1 goto falha

if not exist "pnpm-lock.yaml" (
  echo [ERRO] O pnpm nao gerou pnpm-lock.yaml.
  echo Verifique .npmrc e a configuracao global do pnpm.
  goto falha
)
findstr /b /c:"lockfileVersion:" "pnpm-lock.yaml" >nul 2>nul
if errorlevel 1 (
  echo [ERRO] O lockfile gerado nao possui lockfileVersion valido.
  goto falha
)

echo.
echo [INFO] Validando lint, TypeScript, testes e build...
call %PM% check
if errorlevel 1 goto falha

echo.
echo [OK] Validacoes concluidas.
echo [INFO] Iniciando o servidor de desenvolvimento...

start "Artear Club - Servidor" cmd /k "cd /d ""%~dp0"" && call %PM% dev -- --hostname 127.0.0.1 --port 3000"

echo [INFO] Aguardando o Next.js responder em http://localhost:3000 ...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ok=$false; for($i=0;$i -lt 60;$i++){ try { $r=Invoke-WebRequest -Uri 'http://127.0.0.1:3000' -UseBasicParsing -TimeoutSec 2; if($r.StatusCode -ge 200 -and $r.StatusCode -lt 500){$ok=$true; break} } catch {}; Start-Sleep -Seconds 1 }; if(-not $ok){exit 1}"
if errorlevel 1 (
  echo [ERRO] O servidor nao respondeu na porta 3000.
  echo Verifique a janela "Artear Club - Servidor" para ver o erro.
  pause
  exit /b 1
)

echo [OK] Site iniciado com sucesso!
start "" "http://localhost:3000"
echo.
echo O servidor continua aberto na outra janela.
echo Feche a janela "Artear Club - Servidor" para encerrar o site.
pause
exit /b 0

:falha
echo.
echo [ERRO] Uma etapa falhou. Leia a mensagem acima.
pause
exit /b 1
