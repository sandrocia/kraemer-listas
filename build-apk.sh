#!/bin/bash

echo "🚀 Iniciando build do APK para Kraemer Listas..."

# Verificar se estamos no diretório correto
if [ ! -f "android/gradlew" ]; then
    echo "❌ Erro: Diretório android não encontrado ou gradlew não existe"
    exit 1
fi

# Entrar no diretório android
cd android

# Dar permissão de execução ao gradlew se necessário
chmod +x gradlew

# Limpar builds anteriores
echo "🧹 Limpando builds anteriores..."
./gradlew clean

# Gerar APK de debug (para testes)
echo "📱 Gerando APK de debug..."
./gradlew assembleDebug

if [ $? -eq 0 ]; then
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
else
    echo "❌ Erro ao gerar APK"
    exit 1
fi