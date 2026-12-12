# Portfolio de Pablo

Sitio estático con Vite. `index.html` y `ig.html` comparten el contenido del CV; `lab.html` es una demo de producto. Netlify publica `dist/` desde la rama `main` y sirve `pablopetrus.com`.

## Despliegue y cuentas (leer antes de publicar)

- **Netlify:** el sitio `petrus-portfolio` (`pablopetrus.com`, Site ID `6f4aa7ce-4d30-4ed8-89e3-1ef462c7fb5e`) pertenece al equipo **Pablo Contreras** (`pablo-contreras-perez`). La cuenta de login es **pablo.contreras.perez@gmail.com**. **No** es `galluspetrus@gmail.com` (equipo «Petrus's team», sin acceso a este sitio) ni `aipetrusai`.
- Comprobar con `npx netlify-cli status`. Si sale otra cuenta: `npx netlify-cli logout` y `npx netlify-cli login` (Pablo autoriza en el navegador con la cuenta de arriba). Publicar: `npm run build` y `npx netlify-cli deploy --prod --dir dist`.
- **Créditos:** el equipo está en el plan Free (300 créditos/mes; el periodo se reinicia el día 21). Cada deploy consume créditos, incluidos los automáticos de GitHub y los commits del workflow del CV. Si un deploy sale «Skipped due to account credit usage exceeded» o la CLI devuelve `Forbidden` en `createDeploy`, no es un problema de login: hay que esperar al reinicio o que Pablo compre créditos o mejore el plan en Netlify.
- **GitHub:** repo `pablopetrus/Portfolio-Pablo-Contreras`. Commits con el email `240355151+pablopetrus@users.noreply.github.com`; con otro email el push se rechaza por privacidad.

## Desarrollo

Se necesita Node.js 24 o superior.

```bash
npm ci
npm run dev
npm run build
```

La vista previa de desarrollo escucha sólo en `127.0.0.1:3000`. El sitio no necesita claves de API ni variables de entorno para compilarse. No añadas credenciales al repositorio ni a los archivos cliente.

## CV

`onepage-cv.html` genera el PDF principal enlazado desde ambas portadas. `index.html` genera el PDF largo. Puppeteer se instala sólo al generar PDFs para que el build de Netlify siga siendo ligero. Tras cambiar las fuentes, regenera y revisa los PDFs:

```bash
npm install --no-save --package-lock=false puppeteer@25.16.0
npm run generate-onepage-cv
npm run generate-pdf
```

El workflow de GitHub Actions regenera los tres PDFs cuando cambian las fuentes pertinentes, o manualmente. Compara páginas renderizadas y texto para omitir cambios que solo afectan a los metadatos del PDF y evitar un segundo despliegue innecesario cuando los PDF ya se incluyen en la misma entrega. Revisa visualmente los cambios de diseño antes de fusionar.

## Contenido e idiomas

`index.html` e `ig.html` conservan una estructura estática en inglés, utilizable también por el generador PDF. `portfolio-content.js` centraliza sus traducciones compartidas. Al añadir contenido, actualizar ambas estructuras y las claves EN/ES; las variantes comparten el mismo diccionario. Las páginas editoriales usan `editorial-language.js`, con el mismo almacenamiento `portfolio-language`, inglés por defecto y preferencia persistente.

`/recursos` es la ruta estable del QR. El Starter ZIP, la guía de ocho páginas y el QR se sirven desde `public/descargas/`, conservando los originales proporcionados por el propietario. La demo es ficticia y local; no envía mensajes ni llama a modelos. El arranque incluye un mensaje editable para adaptar el kit a una carpeta existente sin sobrescribir instrucciones. El kit y la guía están en español; la web ofrece instrucciones EN/ES. La descarga no depende de un repositorio independiente: solo añadir ese enlace cuando exista y se haya verificado. `/reflexiones` conserva el artículo original y enlaces a su historial público. Para un nuevo artículo, crear una página con título, firma, fecha real y enlaces a su archivo/historial, sin cambiar las fechas del anterior.

Vite declara las seis páginas públicas; `public/_redirects` admite las rutas principales con y sin barra final. Las variantes del CV y sus URLs existentes se conservan.
