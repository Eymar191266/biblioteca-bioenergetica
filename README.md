# Biblioteca Bioenergética

Sitio educativo estático, adaptable y preparado como Progressive Web App (PWA), publicado con GitHub Pages.

**Sitio:** https://eymar191266.github.io/biblioteca-bioenergetica/

## Contenido

La biblioteca organiza diez colecciones temáticas: biomagnetismo, par biomagnético, medicina bioenergética, bioenergética, terapias complementarias, investigaciones científicas, anatomía y fisiología, microbiología, material educativo, y libros y documentos de consulta.

El repositorio original no contenía libros ni documentos individuales. Por respeto a los derechos de autor y a la veracidad bibliográfica, el catálogo los identifica como pendientes de incorporación en lugar de inventar publicaciones, autores, portadas o enlaces. Añade solamente recursos de acceso autorizado y completa título, autor (si se conoce), descripción, categoría y enlace comprobable.

El buscador filtra colecciones al instante y está listo para indexar títulos, autores y categorías cuando existan registros documentales. No se distribuye material protegido sin permiso.

## PWA y GitHub Pages

- La rama publicada es `main` y la carpeta de publicación es la raíz del repositorio.
- La configuración actual de GitHub Pages está en modo de publicación desde rama; el despliegue se gestiona mediante `pages-build-deployment`.
- `manifest.json`, iconos PNG Android y `sw.js` permiten instalar el sitio y consultar los archivos almacenados previamente sin conexión. La caché se actualiza al visitar el sitio con conexión; al cambiar la estrategia o el shell de la aplicación, incrementa la versión `CACHE_NAME` de `sw.js`.
- URL pública canónica: `https://eymar191266.github.io/biblioteca-bioenergetica/`.

## Preparación Android

La web puede envolverse como aplicación Android con Capacitor. Consulta [ANDROID.md](ANDROID.md) para los requisitos, comandos de generación, configuración del icono y pasos para crear y firmar el APK. No se ha compilado ni probado un APK en este repositorio.

## Aviso educativo

El contenido es exclusivamente educativo e informativo; la presencia de una práctica o tema no significa que su eficacia esté demostrada. Las terapias complementarias no sustituyen la atención médica basada en evidencia, el diagnóstico profesional ni los tratamientos indicados.
