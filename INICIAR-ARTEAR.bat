@echo off
setlocal EnableExtensions
title Artear Club - validar e iniciar
cd /d "%~dp0"

echo.
echo ============================================
echo        ARTEAR CLUB - INICIALIZACAO
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Node.js nao encontrado.
  echo Instale Node.js 24 LTS ou superior e execute novamente.
  pause
  exit /b 1
)

for /f "tokens=1 delims=." %%A in ('node -p "process.versions.node"') do set NODE_MAJOR=%%A
echo [INFO] Node.js detectado: 
node --version
if not defined NODE_MAJOR (
  echo [ERRO] Nao foi possivel identificar a versao do Node.js.
  pause
  exit /b 1
)
if %NODE_MAJOR% LSS 24 (
  echo [ERRO] Este projeto exige Node.js 24 ou superior.
  echo Atualize o Node.js e execute este arquivo novamente.
  pause
  exit /b 1
)

where corepack >nul 2>nul
if not errorlevel 1 (
  set "PM=corepack pnpm"
  echo [INFO] Preparando pnpm 12.29.0 pelo Corepack...
  call corepack prepare pnpm@12.29.0 --activate
  if errorlevel 1 (
    echo [AVISO] Corepack nao conseguiu preparar o pnpm. Tentando instalacao via npm...
    call npm install --global pnpm@12.29.0
    if errorlevel 1 goto falha
    set "PM=pnpm"
  )
) else (
  echo [INFO] Corepack nao encontrado. Instalando pnpm 12.29.0...
  call npm install --global pnpm@12.29.0
  if errorlevel 1 goto falha
  set "PM=pnpm"
)

echo.
echo [INFO] Verificando pnpm...
for /f "tokens=1 delims=." %%A in ('%PM% --version') do set PM_MAJOR=%%A
if not defined PM_MAJOR goto falha
if not "%PM_MAJOR%"=="12" (
  echo [ERRO] Versao do pnpm incompatível. Esperado: 12.x.
  %PM% --version
  goto falha
)
%PM% --version

echo.
echo [INFO] Instalando dependencias...
if exist "pnpm-lock.yaml" (
  call %PM% install --frozen-lockfile
) else (
  echo [AVISO] Lockfile ainda nao existe. Criando durante a instalacao.
  call %PM% install
)
if errorlevel 1 goto falha

echo.
echo [INFO] Executando lint, tipagem, testes e build...
call %PM% check
if errorlevel 1 goto falha

echo.
echo [OK] Todas as validacoes passaram.
echo [INFO] Iniciando o Artear Club em http://localhost:3000
start "" "http://localhost:3000"
call %PM% start
if errorlevel 1 goto falha

echo.
echo [INFO] Servidor encerrado.
pause
exit /b 0

:falha
echo.
echo [ERRO] A inicializacao ou alguma validacao falhou.
echo Leia a mensagem acima, corrija o problema e execute novamente.
pause
exit /b 1
