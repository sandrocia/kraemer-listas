#!/bin/bash

echo "🚀 Gerando APK do Kraemer Listas..."
echo ""

# Verificar se estamos no diretório correto
if [ ! -f "android/gradlew" ]; then
    echo "❌ Erro: Diretório android não encontrado ou gradlew não existe"
    echo "Certifique-se de estar no diretório raiz do projeto"
    exit 1
fi

# Entrar no diretório android
cd android

# Dar permissão de execução ao gradlew
chmod +x gradlew

echo "🧹 Limpando builds anteriores..."
./gradlew clean

echo "📱 Gerando APK de debug..."
./gradlew assembleDebug

if [ $? -ne 0 ]; then
    echo "❌ Erro ao gerar APK"
    exit 1
fi

echo ""
echo "✅ APK gerado com sucesso!"
echo "📁 APK disponível em: android/app/build/outputs/apk/debug/app-debug.apk"
echo ""
echo "🔧 Para instalar no celular:"
echo "1. Copie o arquivo app-debug.apk para seu celular"
echo "2. No celular, vá em Configurações > Segurança > Instalar apps desconhecidos"
echo "3. Ative a instalação de apps de fontes desconhecidas"
echo "4. Abra o arquivo APK e instale"
echo ""
echo "📱 O APK está pronto para uso!"
echo ""