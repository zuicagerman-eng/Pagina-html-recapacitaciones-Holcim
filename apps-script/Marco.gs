/**
 * ═══════════════════════════════════════════════════════════════════════════
 * MARCO · un enlace de Google para la reinducción, sin mover el curso
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * QUÉ HACE
 *   Reparte una dirección de script.google.com que enmarca el curso. El curso
 *   sigue viviendo en GitHub, igual que hasta ahora: aquí no se copia nada ni
 *   se migra nada. Lo único que cambia es la dirección que ve la gente.
 *
 * QUÉ NO HACE
 *   No esconde el curso. Con clic derecho → "Ver código del marco" sale la
 *   dirección de GitHub. Esto cambia el enlace que repartes, no el secreto.
 *
 * ESTO VA EN UN PROYECTO APARTE
 *   No lo pegues junto al Code.gs que guarda los resultados: ese tiene su
 *   propia implementación y su propia URL, y mezclarlos rompería las dos.
 *   Apps Script → Nuevo proyecto → pega esto → Implementar.
 *
 * CÓMO SE IMPLEMENTA
 *   Implementar → Nueva implementación → Aplicación web
 *     Ejecutar como        : Yo
 *     Quién tiene acceso   : Cualquier usuario        ← si no, pide cuenta Google
 *   Copia la URL /exec: esa es la que repartes.
 *
 * Y UN PASO EN EL CURSO
 *   En index.html, pon esa misma URL en ENLACE_PUBLICO. Hace falta porque el
 *   curso arma solo el QR de las jornadas, y dentro del marco "location" sigue
 *   siendo la de GitHub: sin esto, el QR mandaría a la gente justo a la
 *   dirección que querías no enseñar.
 */

/** La dirección donde vive el curso de verdad. Con la barra final. */
var URL_CURSO = "https://zuicagerman-eng.github.io/Pagina-html-recapacitaciones-Holcim/";

/** El título de la pestaña del navegador. */
var TITULO = "HSE-001 · (Re) Inducción H&S";

function doGet(e) {
  /* Lo que venga en la dirección del marco se le pasa tal cual al curso. Sin
     esto, quien escanea el QR de una jornada (?ir=examen&ses=...) entraría por
     la primera lámina y tendría que pasar las 101 para llegar al examen.
     Todo va por encodeURIComponent, que de paso deja el valor inofensivo
     dentro del atributo src. */
  var cola = '';
  if (e && e.parameter) {
    var partes = [];
    Object.keys(e.parameter).forEach(function (k) {
      partes.push(encodeURIComponent(k) + '=' + encodeURIComponent(e.parameter[k]));
    });
    if (partes.length) cola = '?' + partes.join('&');
  }

  var html =
    '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>html,body{margin:0;height:100%;overflow:hidden;background:#071a38}' +
    'iframe{border:0;width:100%;height:100%;display:block}</style>' +
    '</head><body>' +
    /* "allow" y "allowfullscreen" no son adorno: sin ellos el video no se puede
       poner a pantalla completa y en algunos navegadores ni arranca. */
    '<iframe src="' + URL_CURSO + cola + '" ' +
    'allow="autoplay; fullscreen; picture-in-picture; clipboard-write" ' +
    'allowfullscreen></iframe>' +
    '</body></html>';

  return HtmlService.createHtmlOutput(html)
    .setTitle(TITULO)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Comprobación rápida: ejecútala desde el editor y mira el registro. Dice qué
 * dirección va a cargar el marco, para no descubrir una errata en planta.
 */
function comprobarMarco() {
  var r = doGet({ parameter: { ir: 'examen', ses: 'ABC123' } });
  var html = r.getContent();
  var m = html.match(/src="([^"]+)"/);
  Logger.log('El marco cargaría: ' + (m ? m[1] : '(no se encontró el src)'));
  Logger.log('Debe empezar por: ' + URL_CURSO);
  Logger.log('Y llevar al final: ?ir=examen&ses=ABC123');
}
