# 📱 Como Gerar APK do Kraemer Listas

## 🛠️ Pré-requisitos

1. **Java Development Kit (JDK) 11 ou superior**
   - Windows: Baixe em https://adoptium.net/
   - Linux: `sudo apt install openjdk-11-jdk`
   - Mac: `brew install openjdk@11`

2. **Android Studio** (opcional, mas recomendado)
   - Baixe em https://developer.android.com/studio
   - Ou use apenas a linha de comando

## 🚀 Passo a Passo para Gerar APK

### Método 1: Linha de Comando (Mais Rápido)

1. **Configure o JAVA_HOME**
   ```bash
   # Linux/Mac
   export JAVA_HOME=/usr/lib/jvm/java-11-openjdk
   
   # Windows (PowerShell)
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-11"
   ```

2. **Execute o script de build**
   ```bash
   # No diretório do projeto
   cd android
   chmod +x gradlew
   ./gradlew clean assembleDebug
   ```

3. **Encontre o APK gerado**
   ```
   android/app/build/outputs/apk/debug/app-debug.apk
   ```

### Método 2: Usando Android Studio (Mais Visual)

1. **Abra o projeto no Android Studio**
   ```bash
   npx cap open android
   ```

2. **No Android Studio:**
   - Aguarde o Gradle sync terminar
   - Vá em `Build > Build Bundle(s) / APK(s) > Build APK(s)`
   - Escolha `Debug`
   - Aguarde o build finalizar

3. **Localize o APK**
   - Uma notificação aparecerá quando terminar
   - Clique em `locate` para encontrar o APK

## 📱 Como Instalar o APK no Celular

1. **No seu celular Android:**
   - Vá em `Configurações > Segurança > Instalar apps desconhecidos`
   - Ative a instalação de fontes desconhecidas
   - Para Android 8+: Ative para o navegador ou app específico

2. **Transfira o APK para o celular:**
   - USB: Conecte o celular e copie o arquivo
   - Nuvem: Upload para Google Drive, Dropbox, etc.
   - Wi-Fi: Use apps like AirDroid

3. **Instale o APK:**
   - Abra o arquivo APK no celular
   - Confirme a instalação
   - Pronto! O app aparecerá na tela inicial

## 🔧 Arquivos Gerados

- **app-debug.apk**: APK para testes (não assinado)
- **app-release.apk**: APK para produção (assinado - precisa de keystore)

## 🐛 Solução de Problemas

### Erro: JAVA_HOME não configurado
```bash
# Linux/Mac
echo 'export JAVA_HOME=/usr/lib/jvm/java-11-openjdk' >> ~/.bashrc
source ~/.bashrc

# Windows
setx JAVA_HOME "C:\Program Files\Java\jdk-11"
```

### Erro: Permissão negada no gradlew
```bash
chmod +x android/gradlew
```

### Erro: Falta o Android SDK
Instale o Android Studio ou o Android SDK Command Line Tools

### Erro: Build falhou
```bash
cd android
./gradlew clean
./gradlew assembleDebug --stacktrace
```

## 🎉 Próximos Passos

Depois de gerar o APK:
1. Teste em pelo menos 2 dispositivos diferentes
2. Verifique todas as funcionalidades
3. Se funcionar bem, você pode gerar uma versão de produção
4. Para publicar na Play Store, precisará criar uma keystore

## 📞 Suporte

Se encontrar problemas, verifique:
- Versão do Java (java -version)
- Variáveis de ambiente (echo $JAVA_HOME)
- Logs de erro do Gradle
- Espaço em disco disponível (> 5GB recomendado)