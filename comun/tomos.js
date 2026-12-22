/* =====================================================================
   Lista de tomos de SmartMat.
   Para agregar un tomo nuevo:
     1. Guarda su página en la carpeta tomos/ (por ejemplo tomos/tomo6.html).
     2. Agrega aquí una línea con sus datos. El orden de esta lista es el
        orden en que aparecen en la biblioteca y en el panel del administrador.
   id      → nombre interno; no lo cambies después, ahí se guarda el progreso.
   area    → a qué área pertenece: un id de la lista AREAS.
   fichas  → cuántas fichas tiene el tomo.
   color   → color de su tarjeta en la biblioteca.
   titulos → nombre de cada ficha, en orden (se ve en «Sigue donde te quedaste»).
   pdf     → enlace de Google Drive para descargar el PDF del tomo.
             Si está vacío (''), el botón «Descargar PDF» no aparece.
   unidad, unidades, ancla → solo si el tomo no usa «fichas» (inglés usa «unidades»).
   ===================================================================== */

/* Áreas. abierta → si los estudiantes la tienen disponible mientras el
   administrador no diga otra cosa en su panel (true = sí, false = bloqueada). */
window.AREAS=[
 {id:'mate',nombre:'Matemáticas',color:'#2563eb',abierta:true,desc:'Números, sumas, restas, figuras, medidas y problemas.'},
 {id:'ingles',nombre:'Inglés',color:'#c2410c',abierta:false,desc:'Escucha, lee y escribe tus primeras palabras en inglés.'},
];

window.TOMOS=[
 {id:'tomo3',num:3,area:'mate',edad:'6 años',grado:'1.er grado',fichas:23,archivo:'tomos/tomo3.html',pdf:'https://drive.google.com/file/d/1qGspMOMNKTUc3OcFV4Bp406bputzTH-s/view?usp=sharing',color:'#2563eb',
  temas:'Números hasta el 20, sumas y restas, figuras, el reloj y las monedas.',
  titulos:['Cuenta y escribe del 10 al 15', 'Traza y escribe del 11 al 20', 'Une cada número con su nombre', 'Mayor, menor o igual', 'Sumas con dibujos (parte 1)', 'Sumas con dibujos (parte 2)', 'Sumas en la recta numérica', 'Completa la operación', 'Marcos de diez', 'Restas con dibujos (parte 1)', 'Restas con dibujos (parte 2)', 'Contar de 2 en 2, de 5 en 5 y de 10 en 10', 'Antes y después (hasta el 20)', 'Encuentra la figura igual', 'Cuerpos geométricos', 'Simetría: completa el dibujo', 'Patrones con tres elementos', 'Primero, segundo… quinto', 'El reloj: horas en punto', 'Monedas de soles', 'Pictograma: cuenta y pinta', 'Problemas con sumas y restas', 'Reto matemático final']},
 {id:'tomo4',num:4,area:'mate',edad:'7 años',grado:'2.° grado',fichas:27,archivo:'tomos/tomo4.html',pdf:'https://drive.google.com/file/d/1JWUtfAp9Nv-1DZfSMqLUIJ1mgkSoKSnY/view?usp=sharing',color:'#16a34a',
  temas:'Números hasta 100, sumas y restas, primeras multiplicaciones y medidas.',
  titulos:['Decenas y unidades', 'Descompón números hasta 99', 'Escribe los números con letras', 'Compara y ordena hasta 100', 'Antes, entre y después', 'Series numéricas', 'Números pares e impares', 'Sumas sin llevar', 'Sumas llevando', 'Restas sin prestar', 'Restas prestando', 'Saltos en la recta numérica', 'Completa la operación', 'El doble y la mitad', 'Multiplicar es sumar grupos iguales', 'Tablas del 2, del 5 y del 10', 'Figuras planas: lados y vértices', 'Cuerpos geométricos', 'Simetría: completa la figura', 'Medimos con la regla', 'El reloj: en punto y y media', 'El calendario', 'Monedas y billetes', 'Tablas y gráficos de barras', 'Patrones numéricos y de figuras', 'Problemas de suma y resta', 'Reto matemático final']},
 {id:'tomo5',num:5,area:'mate',edad:'8 años',grado:'3.er grado',fichas:28,archivo:'tomos/tomo5.html',pdf:'https://drive.google.com/file/d/1XaPeQzTynEafcbxpa8A44KznMth-9a-f/view?usp=sharing',color:'#7c3aed',
  temas:'Números hasta 1000, multiplicación y división, fracciones y ángulos.',
  titulos:['Centenas, decenas y unidades', 'Descomposición de números', 'Números con letras hasta el 1000', 'Compara y ordena hasta el 1000', 'Redondeo y estimación', 'Sumas de tres cifras llevando', 'Restas de tres cifras prestando', 'La tabla pitagórica', 'Tablas del 6, del 7, del 8 y del 9', 'Multiplicación por una cifra', 'Propiedades de la multiplicación', 'División: repartir en partes iguales', 'Multiplicación y división: operaciones inversas', 'Fracciones: ¿qué parte está pintada?', 'Pinta y compara fracciones', 'Fracción de una cantidad', 'Ecuaciones: encuentra el número escondido', 'Ángulos: recto, agudo y obtuso', 'Perímetro', 'Medidas de longitud', 'Masa y capacidad', 'El reloj: horas y minutos', 'Dinero: compras y vuelto', 'Leer un gráfico de barras', 'Pictogramas', 'Patrones y secuencias', 'Problemas de dos pasos', 'Reto matemático final']},
 {id:'tomo6',num:6,area:'mate',edad:'9 años',grado:'4.° grado',fichas:25,archivo:'tomos/tomo6.html',pdf:'https://drive.google.com/file/d/19FrS7-zgsL3zPaQrEqnkmeNtPZ2th3iW/view?usp=sharing',color:'#ea580c',
  temas:'Números hasta 100 000, fracciones y decimales, geometría y estadística.',
  titulos:['Números hasta el 100 000', 'Valor posicional y descomposición', 'Comparar, ordenar y redondear', 'Números romanos', 'Sumas y restas con números grandes', 'Multiplicación por dos cifras', 'División con residuo', 'Múltiplos, divisores y números primos', 'Operaciones combinadas', 'Fracciones equivalentes', 'Comparar y ordenar fracciones', 'Suma y resta de fracciones', 'Números decimales', 'Suma y resta de decimales', 'Clasificación de triángulos', 'Cuadriláteros y polígonos', 'Perímetro y área en la cuadrícula', 'Coordenadas en la cuadrícula', 'Conversión de unidades de medida', 'El tiempo: horarios y duración', 'Estadística: tabla de frecuencias', 'Probabilidad: seguro, posible o imposible', 'Patrones, máquinas y ecuaciones', 'Problemas de varios pasos', 'Reto matemático final']},
 {id:'tomo7',num:7,area:'mate',edad:'10 años',grado:'5.° grado',fichas:30,archivo:'tomos/tomo7.html',pdf:'https://drive.google.com/file/d/1Nch9SXtHcwJuuCBLMgBbLhueI01S1Rat/view?usp=sharing',color:'#db2777',
  temas:'Millones, potencias, porcentajes, proporcionalidad y ecuaciones.',
  titulos:['Números hasta los millones', 'Valor posicional y descomposición', 'Comparar, ordenar y redondear', 'Adición y sustracción', 'Multiplicación por tres cifras', 'División entre dos cifras', 'Potenciación y raíz cuadrada', 'Operaciones combinadas', 'Criterios de divisibilidad', 'Números primos y factores primos', 'MCM y MCD', 'Fracciones propias, impropias y mixtas', 'Suma y resta de fracciones heterogéneas', 'Multiplicación de fracciones y fracción de un número', 'Números decimales hasta los milésimos', 'Operaciones con decimales', 'Porcentajes', 'Proporcionalidad y regla de tres', 'Sucesiones y patrones', 'Ecuaciones e inecuaciones', 'Ángulos', 'Polígonos y circunferencia', 'Área de figuras planas', 'Volumen de prismas', 'Plano cartesiano: traslaciones y simetría', 'Medidas: longitud, masa, capacidad y tiempo', 'Estadística: media, moda y gráficos', 'Probabilidad', 'Problemas de varios pasos', 'Reto matemático final']},
 {id:'tomo8',num:8,area:'mate',edad:'11 años',grado:'6.° grado',fichas:30,archivo:'tomos/tomo8.html',pdf:'https://drive.google.com/file/d/1t1V-NezyUZaueFJ2y9y2T6Jz6dpksceP/view?usp=sharing',color:'#0d9488',
  temas:'Números enteros, fracciones, porcentajes, geometría y probabilidad.',
  titulos:['Números hasta los millones', 'Potencias y raíces', 'Operaciones combinadas', 'Criterios de divisibilidad', 'Descomposición en factores primos', 'MCM y MCD', 'Fracciones: simplificar, mixtos y comparar', 'Suma y resta de fracciones', 'Multiplicación y división de fracciones', 'Números decimales hasta los milésimos', 'Multiplicación de decimales', 'División de decimales', 'Fracciones, decimales y porcentajes', 'Porcentajes en la vida diaria', 'Razones y proporciones', 'Regla de tres simple', 'Números enteros', 'Ángulos', 'Polígonos y sus ángulos', 'Áreas de polígonos', 'Circunferencia y círculo', 'Áreas de figuras compuestas', 'Volumen de prismas', 'Plano cartesiano y transformaciones', 'Unidades de medida y velocidad', 'Estadística: media, mediana y moda', 'Probabilidad y conteo', 'Ecuaciones y patrones', 'Problemas de varios pasos', 'Reto matemático final']},
 {id:'ingles4',num:4,area:'ingles',edad:'7 años',grado:'2.° grado',fichas:27,unidad:'Unidad',unidades:'unidades',ancla:'unit-',archivo:'tomos/ingles4.html',pdf:'',color:'#0f766e',
  temas:'Saludos, abecedario, números, colores, familia, animales, comida y más.',
  titulos:['Hello!','My name is…','The alphabet','First letters','Numbers 1 to 10','Numbers 11 to 20','Colors','Shapes','My classroom','Classroom commands','My family','My body','Feelings','Pets and farm animals','Wild animals','Food','Clothes','Toys','My house','In, on, under','Days of the week','The weather','I can…','My day','One and many','Let\'s read!','Final English challenge']},
 {id:'ingles5',num:5,area:'ingles',edad:'8 años',grado:'3.er grado',fichas:30,unidad:'Unidad',unidades:'unidades',ancla:'unit-',archivo:'tomos/ingles5.html',pdf:'',color:'#0369a1',
  temas:'La hora, los meses, la rutina, profesiones, la ciudad, deportes y el pasado.',
  titulos:['Nice to meet you!','How do you spell it?','Numbers 20 to 100','Months and ordinals','Seasons and weather','What time is it?','My daily routine','School subjects','Jobs','Places in town','Where is it?','Transport','Sports and hobbies','Opposites','Describing people','Animal habitats','Healthy food','At the shop','There is / There are','What are you wearing?','What are you doing?','Have got / Has got','My, your, his, her','Question words','Can and can\'t: rules','Always, sometimes, never','Yesterday: was / were','Let\'s read: At the zoo','Let\'s write: My best friend','Final English challenge']},
];

/* Botón «Descargar PDF» que se muestra en la portada de cada tomo */
window.pdfBoton=id=>{const t=(window.TOMOS||[]).find(x=>x.id==id);
 return t&&t.pdf?`<a class="sm-outb" href="${t.pdf}" target="_blank" rel="noopener">📄 Descargar PDF</a>`:''};
