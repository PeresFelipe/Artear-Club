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

set "PM=pnpm"
where corepack >nul 2>nul
if not errorlevel 1 (
  echo [INFO] Preparando pnpm 12.29.0 pelo Corepack...
  call corepack prepare pnpm@12.29.0 --activate
  if errorlevel 1 (
    echo [AVISO] Corepack falhou. Verificando pnpm instalado...
    where pnpm >nul 2>nul
    if errorlevel 1 (
      call npm install --global pnpm@12.29.0
      if errorlevel 1 goto falha
    )
  )
) else (
  where pnpm >nul 2>nul
  if errorlevel 1 (
    echo [INFO] Instalando pnpm 12.29.0...
    call npm install --global pnpm@12.29.0
    if errorlevel 1 goto falha
  )
)

echo.
echo [INFO] Versao do pnpm:
call %PM% --version
if errorlevel 1 goto falha

echo.
echo [INFO] Instalando dependencias e sincronizando lockfile...
if exist "pnpm-lock.yaml" (
  echo [INFO] Lockfile local encontrado. O pnpm vai validar e sincronizar o arquivo.
) else (
  echo [INFO] Primeira instalacao: o pnpm vai criar pnpm-lock.yaml.
)
REM Nao usar --frozen-lockfile aqui: o repositorio ainda pode nao ter um lockfile valido.
call %PM% install --no-frozen-lockfile --lockfile=true
if errorlevel 1 goto falha

if not exist "pnpm-lock.yaml" (
  echo [ERRO] O pnpm terminou sem gerar pnpm-lock.yaml.
  echo Verifique a conexao com o registry e a configuracao do pnpm.
  goto falha
)
findstr /b /c:"lockfileVersion:" "pnpm-lock.yaml" >nul 2>nul
if errorlevel 1 (
  echo [ERRO] O lockfile esta vazio ou invalido.
  goto falha
)

echo.
echo [INFO] Validando lint, TypeScript, testes e build...
call %PM% check
if errorlevel 1 goto falha

echo.
echo [OK] Validacoes concluidas.
echo [INFO] Iniciando o servidor de desenvolvimento...

start "Artear Club - Servidor" cmd /k "cd /d ""%~dp0"" && call pnpm dev -- --hostname 127.0.0.1 --port 3000"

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
