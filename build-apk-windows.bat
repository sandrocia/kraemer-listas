@echo off
echo 🚀 Gerando APK do Kraemer Listas...
echo.

REM Verificar se estamos no diretório correto
if not exist "android\gradlew.bat" (
    echo ❌ Erro: Diretório android não encontrado ou gradlew.bat não existe
    echo Certifique-se de estar no diretório raiz do projeto
    pause
    exit /b 1
)

REM Entrar no diretório android
cd android

echo 🧹 Limpando builds anteriores...
call gradlew.bat clean

echo 📱 Gerando APK de debug...
call gradlew.bat assembleDebug

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Erro ao gerar APK
    pause
    exit /b 1
)

echo.
echo ✅ APK gerado com sucesso!
echo 📁 APK disponível em: android\app\build\outputs\apk\debug\app-debug.apk
echo.
echo 🔧 Para instalar no celular:
echo 1. Copie o arquivo app-debug.apk para seu celular
echo 2. No celular, vá em Configurações > Segurança > Instalar apps desconhecidos
echo 3. Ative a instalação de apps de fontes desconhecidas
echo 4. Abra o arquivo APK e instale
echo.
echo 📱 O APK está pronto para uso!
echo.
pause