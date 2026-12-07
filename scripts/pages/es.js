'use strict';

const { ALTERNATES } = require('../languages');

module.exports = {
  path: '/es/',
  lang: 'es',
  alternates: ALTERNATES,
  title: 'Descargar videos de Threads — Descargador de videos y fotos gratis | Threads Download',
  ogTitle: 'Descargador de videos de Threads — Threads Download',
  description: 'Descarga videos, fotos y carruseles de cualquier publicación pública de Threads gratis. Sin registro, sin app y sin marca de agua. Funciona en iPhone, Android y PC.',
  webApp: { name: 'Threads Download' },
  eyebrow: 'Gratis • Sin registro • Sin marca de agua',
  h1: 'Descargador de videos de Threads',
  subhead: 'Pega el enlace de cualquier publicación pública de Threads y guarda el video, la foto o el carrusel completo. Sin app y sin cuenta.',
  body: `
<h2>Cómo descargar un video de Threads</h2>
<ol>
  <li>Abre la publicación en la app de Threads, toca los tres puntos (⋯) o el icono de compartir y elige <strong>Copiar enlace</strong>.</li>
  <li>Pega el enlace en el cuadro de arriba y toca <strong>Obtener</strong>.</li>
  <li>Toca <strong>Descargar MP4</strong> para un video, <strong>Descargar imagen</strong> para una foto o <strong>Descargar todo (ZIP)</strong> para una publicación con varios elementos.</li>
</ol>

<h2>¿Qué se puede descargar?</h2>
<p>Videos, fotos sueltas y carruseles (varias fotos y videos en una publicación). Los archivos se descargan en la calidad original que guarda Threads, sin recomprimir y sin marca de agua. Las publicaciones solo de texto no tienen nada que descargar.</p>

<h2>¿Dónde se guardan los archivos?</h2>
<ul>
  <li><strong>Android:</strong> Chrome los guarda en la carpeta Descargas y aparecen en Google Fotos o en la galería en unos segundos.</li>
  <li><strong>iPhone:</strong> Safari los guarda en la app Archivos, carpeta Descargas. Abre el video, toca Compartir y elige <strong>Guardar video</strong> para pasarlo a Fotos.</li>
  <li><strong>Computadora:</strong> en la carpeta de descargas de tu navegador.</li>
</ul>

<h2>¿Es seguro?</h2>
<p>Sí. No pedimos iniciar sesión ni guardamos tus descargas o enlaces. El archivo viaja directamente desde los servidores de Meta a tu navegador. Usamos Google Analytics solo para contar visitas.</p>

<h2>Respeta a los creadores</h2>
<p>Cada publicación pertenece a quien la creó. Guardarla para verla después está bien, pero pide permiso antes de volver a publicarla o usarla con fines comerciales.</p>
`,
  faq: [
    ['¿Cómo descargo un video de Threads?', 'Copia el enlace de la publicación desde el menú de tres puntos o el icono de compartir, pégalo en esta página, toca Obtener y luego Descargar MP4.'],
    ['¿Threads Download es gratis?', 'Sí, totalmente gratis. Sin cuenta, sin app y sin marca de agua en los archivos descargados.'],
    ['¿Funciona en iPhone y Android?', 'Sí. Funciona en cualquier navegador moderno, incluidos Safari en iPhone y Chrome en Android. No hay que instalar nada.'],
    ['¿Los videos descargados tienen sonido?', 'Sí, si el video original tiene sonido. Recibes el mismo archivo MP4 que sirve Threads, con su audio.'],
    ['¿Puedo descargar todas las fotos de un carrusel a la vez?', 'Sí. Toca Descargar todo (ZIP) para obtener todas las fotos y videos en un solo archivo. También puedes descargar cada elemento por separado.'],
    ['¿Por qué no se descarga mi video de Threads?', 'Las causas más comunes: la publicación es privada o se eliminó, copiaste el enlace de un perfil en vez de una publicación, o la vista previa estuvo abierta demasiado tiempo y el enlace caducó. Toca Obtener otra vez.'],
    ['¿Puedo descargar publicaciones privadas?', 'No. Solo funcionan las publicaciones públicas, porque las privadas requieren iniciar sesión y nunca te lo pedimos.'],
    ['¿Hay un límite de descargas?', 'Para evitar abusos, cada IP puede consultar 15 publicaciones por minuto y descargar 10 archivos cada 10 minutos. El uso normal nunca llega a ese límite.']
  ]
};
