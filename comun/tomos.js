/* =====================================================================
   Lista de tomos de SmartMat.
   Para agregar un tomo nuevo:
     1. Guarda su página en la carpeta tomos/ (por ejemplo tomos/tomo6.html).
     2. Agrega aquí una línea con sus datos. El orden de esta lista es el
        orden en que aparecen en la biblioteca y en el panel del administrador.
   id      → nombre interno; no lo cambies después, ahí se guarda el progreso.
   fichas  → cuántas fichas tiene el tomo.
   color / acento → colores de su tarjeta en la biblioteca.
   pdf     → enlace de Google Drive para descargar el PDF del tomo.
             Si está vacío (''), el botón «Descargar PDF» no aparece.
   ===================================================================== */
window.TOMOS=[
 {id:'tomo3',num:3,area:'Matemáticas',edad:'6 años',grado:'1.er grado',fichas:23,archivo:'tomos/tomo3.html',pdf:'https://drive.google.com/file/d/1qGspMOMNKTUc3OcFV4Bp406bputzTH-s/view?usp=sharing',color:'#2563eb',acento:'#fdba74',
  temas:'Números hasta el 20, sumas y restas con dibujos, figuras, patrones, el reloj y las monedas.'},
 {id:'tomo4',num:4,area:'Matemáticas',edad:'7 años',grado:'2.° grado',fichas:27,archivo:'tomos/tomo4.html',pdf:'https://drive.google.com/file/d/1JWUtfAp9Nv-1DZfSMqLUIJ1mgkSoKSnY/view?usp=sharing',color:'#0f766e',acento:'#fdba74',
  temas:'Números hasta 100, sumas y restas, primeras multiplicaciones, geometría y medida.'},
 {id:'tomo5',num:5,area:'Matemáticas',edad:'8 años',grado:'3.er grado',fichas:28,archivo:'tomos/tomo5.html',pdf:'https://drive.google.com/file/d/1XaPeQzTynEafcbxpa8A44KznMth-9a-f/view?usp=sharing',color:'#312e81',acento:'#fbbf24',
  temas:'Números hasta 1000, multiplicación y división, fracciones, ángulos, perímetro y medidas.'},
 {id:'tomo6',num:6,area:'Matemáticas',edad:'9 años',grado:'4.° grado',fichas:25,archivo:'tomos/tomo6.html',pdf:'https://drive.google.com/file/d/19FrS7-zgsL3zPaQrEqnkmeNtPZ2th3iW/view?usp=sharing',color:'#0b2545',acento:'#ff8a65',
  temas:'Números hasta 100 000, operaciones, fracciones y decimales, geometría, medida, estadística y probabilidad.'},
 {id:'tomo7',num:7,area:'Matemáticas',edad:'10 años',grado:'5.° grado',fichas:30,archivo:'tomos/tomo7.html',pdf:'https://drive.google.com/file/d/1Nch9SXtHcwJuuCBLMgBbLhueI01S1Rat/view?usp=sharing',color:'#0b3b3c',acento:'#f5a524',
  temas:'Números hasta los millones, potencias, divisibilidad, fracciones, decimales y porcentajes, proporcionalidad, ecuaciones, geometría y estadística.'},
 {id:'tomo8',num:8,area:'Matemáticas',edad:'11 años',grado:'6.° grado',fichas:30,archivo:'tomos/tomo8.html',pdf:'https://drive.google.com/file/d/1t1V-NezyUZaueFJ2y9y2T6Jz6dpksceP/view?usp=sharing',color:'#0b3037',acento:'#f2a33a',
  temas:'Números grandes, potencias, fracciones, decimales y porcentajes, proporcionalidad, números enteros, geometría, medida, estadística y probabilidad.'},
];

/* Botón «Descargar PDF» que se muestra en la portada de cada tomo */
window.pdfBoton=id=>{const t=(window.TOMOS||[]).find(x=>x.id==id);
 return t&&t.pdf?`<a class="sm-outb" href="${t.pdf}" target="_blank" rel="noopener">📄 Descargar PDF</a>`:''};
