# Preparar una APK Android

## Decisión técnica

La web utiliza **Capacitor** para generar una aplicación Android con los archivos del sitio incluidos localmente. Así la biblioteca puede abrirse sin conexión después de instalarla y no depende de alojar el sitio dentro del APK como una URL remota. Una Trusted Web Activity requeriría publicar Digital Asset Links en la raíz del dominio; el sitio actual usa la ruta de proyecto de GitHub Pages (`/biblioteca-bioenergetica/`), por lo que Capacitor evita ese requisito adicional.

## Requisitos

- Node.js LTS y npm.
- Android Studio con Android SDK instalado.
- Una computadora con acceso a Internet para instalar herramientas y sincronizar el proyecto.

## Crear el proyecto Android

Desde la carpeta del repositorio, instala las dependencias Capacitor de la misma versión mayor estable:

```sh
npm install @capacitor/core @capacitor/android @capacitor/splash-screen
npm install --save-dev @capacitor/cli
npm run android:prepare
npx cap add android
npx cap sync android
npx cap open android
```

`android:prepare` copia únicamente los archivos del sitio a `www/`; esa carpeta y el proyecto generado se mantienen fuera del contenido publicado en GitHub Pages. Después de cambiar la web, vuelve a ejecutar `npm run android:prepare` y `npx cap sync android`.

La configuración de `capacitor.config.json` define el nombre, el identificador Android y la pantalla de inicio. El identificador `com.eymar191266.bibliotecabioenergetica` debe permanecer igual después de publicar la aplicación. En Android Studio, usa **Image Asset** para generar los iconos adaptativos desde `assets/icon-512.png`; revisa el resultado en el emulador y en un dispositivo real.

## Compilar y firmar

1. Abre el proyecto Android con `npm run android:open` y espera a que Gradle termine de sincronizar.
2. Para una prueba local, selecciona **Build > Build APK(s)**. El APK de depuración no sirve como publicación final.
3. Para distribuir una versión, selecciona **Build > Generate Signed Bundle / APK > APK** (o Android App Bundle si la tienda lo solicita), crea o selecciona una clave de firma y compila la variante `release`.
4. Instala y prueba el APK firmado en un dispositivo Android, tanto con conexión como en modo avión.

Conserva el archivo de clave (`.jks`/`.keystore`) y sus contraseñas en un gestor seguro. No los incluyas en Git ni los compartas; perder la clave puede impedir actualizar la aplicación ya distribuida. Este repositorio no incluye una APK compilada ni una firma.
