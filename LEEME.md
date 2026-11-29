# Impulso Web: cómo obtener el .apk y el .exe

No necesitas instalar nada. GitHub los compila gratis en la nube.

1. Crea una cuenta en https://github.com y un repositorio nuevo (botón "New"), llamado por ejemplo `impulso-web`.
2. Entra al repositorio, pulsa "Add file > Upload files" y arrastra TODO el contenido de esta carpeta
   (incluida la carpeta `.github`). Si tu sistema no sube la carpeta oculta `.github`, pulsa
   "Add file > Create new file", escribe como nombre `.github/workflows/build.yml` y pega el contenido de `build-workflow.yml`.
3. Pulsa "Commit changes". En la pestaña **Actions** empezará solo "Construir apps" (tarda unos 5-10 minutos).
   Si no arranca: Actions > "Construir apps" > "Run workflow".
4. Cuando termine (check verde), abre esa ejecución y baja de **Artifacts**:
   - `Impulso-Web-Android-APK`  -> app-debug.apk
   - `Impulso-Web-Windows-EXE`  -> instalador y versión portable (.exe)

## Instalar
- Android: pasa el .apk al celular y ábrelo. Android pedirá permitir "instalar apps desconocidas" (es normal).
- Windows: abre el instalador o el portable. Como no está firmado, Windows SmartScreen avisará:
  "Más información > Ejecutar de todos modos".

## Importante
- Los datos se guardan dentro de cada app y dispositivo; no se sincronizan entre celular y computador.
- El APK es de prueba (debug): sirve para instalar directamente, no para subir a Google Play.
