# Felicitas Elena · sitio web

Sitio estático en HTML + CSS + JavaScript vanilla. No necesita compilación ni dependencias: se abre y se publica tal cual.

```
index.html                 Bienvenida
mi-historia.html           Mi historia
diseno-humano.html         Carta de Diseño Humano
identidad-energetica.html  Identidad Energética
sello-expansivo.html       Sello Expansivo
blog.html                  Blog / Newsletter Entre Líneas
styles.css                 Todos los estilos (variables de color y tipografía al inicio)
main.js                    Menú desplegable en mobile
img/                       Imágenes en WebP
```

## Verlo en tu computadora

Abrí `index.html` en el navegador, o levantá un servidor local desde esta carpeta:

```bash
python3 -m http.server 8000
```

y entrá a <http://localhost:8000>.

## Links y datos externos

Están todos cargados. Si alguno cambia, buscá el valor viejo y reemplazalo en los archivos `.html` (con "Buscar y reemplazar en todos los archivos" de tu editor):

| Qué | Valor actual | Dónde aparece |
|---|---|---|
| WhatsApp | `https://wa.me/message/SGUKCJODY2B7L1` | Footer de todas las páginas, Diseño Humano, Identidad Energética |
| Pago Carta de Diseño Humano | `https://mpago.li/1VdBKCB` | Diseño Humano |
| Pago Identidad Energética | `https://mpago.la/25EMRsN` | Identidad Energética |
| Pago Sello Expansivo | `https://mpago.la/2vmz3zT` | Sello Expansivo (botón final) |
| Datos de transferencia | Alias, CBU, etc. | Ventana `<dialog id="transferencia">` en Diseño Humano e Identidad Energética |
| Blog | `https://felicitaselena.blogspot.com/` | Blog |
| Newsletter | `https://felicitas-camino-a-lo-sagrado-n4v9yv.subscribepage.io/` | Blog |

Los links "Términos y ayuda" y "Política de privacidad" del footer apuntan a `#`: reemplazalos cuando tengas esas páginas.

**Newsletter:** el botón "Quiero recibir Entre Líneas" (en `blog.html`) lleva a la página de suscripción de MailerLite. Para que el correo se cargue directo en el sitio, creá un formulario embebido en MailerLite (*Forms → Embedded forms*) y reemplazá ese botón por el código que te da.

## Publicar

Es un sitio estático: subí el contenido de esta carpeta tal cual (sin `README.md` si no querés).

- **GitHub Pages:** subí los archivos a un repositorio, andá a *Settings → Pages*, elegí *Deploy from a branch*, rama `main` y carpeta `/ (root)`. Este sitio está publicado en el repositorio `felicitaselena/felicitaselena.github.io` y queda en <https://felicitaselena.github.io/>. Cada push a `main` lo actualiza solo.
- **Netlify:** arrastrá la carpeta a <https://app.netlify.com/drop>.
- **Vercel:** importá el repositorio desde <https://vercel.com/new> (sin framework ni comando de build).

## Cambiar colores o tipografías

Están todos como variables al principio de `styles.css` (`--bordo`, `--rosa-dior`, `--azul`, etc.). Cada sección usa una de las clases `tema-bordo`, `tema-verde`, `tema-dior`, `tema-rosa-claro`, `tema-azul` o `tema-azul-claro`.
