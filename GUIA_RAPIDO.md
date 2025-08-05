# 🚀 Guia Rápido: Download e Setup

## 📥 Passo 1: Baixe o Projeto

O arquivo completo está em: `/tmp/kraemer-listas-projeto-completo.tar.gz` (~2.6MB)

### Como baixar:
1. Abra o gerenciador de arquivos do seu sistema
2. Navegue até o diretório `/tmp/`
3. Copie `kraemer-listas-projeto-completo.tar.gz` para sua pasta de Downloads
4. Extraia o arquivo para uma pasta chamada `kraemer-listas`

## ⚡ Passo 2: Extraia e Configure

```bash
# Entre no diretório onde extraiu
cd kraemer-listas

# Instale as dependências
npm install
```

## 📱 Passo 3: Gere o APK

**Windows:**
```bash
build-apk-windows.bat
```

**Linux/Mac:**
```bash
chmod +x build-apk-linux.sh
./build-apk-linux.sh
```

## 🎉 Passo 4: Instale no Celular

1. Copie `android/app/build/outputs/apk/debug/app-debug.apk` para seu celular
2. Ative "Instalar apps desconhecidos" nas configurações
3. Abra o APK e instale

## ✅ Pronto!

Seu app Kraemer Listas estará instalado e funcionando!