console.log("JS conectado");
const lineas_dialogos = [
"Guardián del Océano: Bienvenido, marinero.",
"Pocos escuchan el llamado del mar cuando comienza a sufrir.",
"Te encuentras ante una paradoja: el océano da vida… pero la humanidad se la arrebata poco a poco.",   
"Yo soy el Guardián del Océano.",
"Gobierno las mareas, las tormentas y el silencio de las profundidades.",
"Pero ni siquiera yo puedo restaurar el equilibrio sin ayuda." ,
"No pondré a prueba tu fuerza, sino tus decisiones.",
"A través de tres pruebas, enfrentarás preguntas que definirán el destino del mar.",
"Cada prueba contiene cinco decisiones.",
"Responde con sabiduría y el océano podrá sanar.",
"Equivócate… y su furia crecerá.",
"Cada prueba tendrá consecuencias. Luz u oscuridad. Equilibrio o colapso.",
"Tu destino final dependerá de cuántas veces elijas proteger al océano… o darle la espalda.",
"Ahora, marinero… El océano te observa."
];
let parrafos = 0;
let dialogoElemento = document.getElementById("conversacion");
let btn_dialogo = document.getElementById("tarjeta-dialogo");
let presionar = true

dialogoElemento.textContent = lineas_dialogos[parrafos];

 btn_dialogo.addEventListener("click", function(){
       parrafos++;
      if (parrafos < lineas_dialogos.length) {
        dialogoElemento.textContent = lineas_dialogos[parrafos];
      } else {
        console.log("Fin del diálogo");
        fin_dialogo();
      }
    })

document.addEventListener("keydown", function (event) {
  if(presionar === true){
    
    if (event.key === "Enter" || event.key === " ") {
      parrafos++;
      if (parrafos < lineas_dialogos.length) {
        dialogoElemento.textContent = lineas_dialogos[parrafos];
      } else {
        console.log("Fin del diálogo");
        fin_dialogo();
      }
    }
  }
  })

const lineas_preguntas = [
{
pregunta: "Una ciudad costera quiere reducir su impacto en el mar. ¿Qué medida tendría el efecto más inmediato?",
respuestas: ["A) Construir más hoteles","B) Limpiar solo las playas turísticas","C) Reducir el uso de plásticos de un solo uso","D) Aumentar la pesca local"],
correcta: 2
},
  
{
pregunta:"Una tortuga confunde una bolsa plástica con alimento. ¿Qué problema ambiental representa esto?",
respuestas:["A) Falta de oxígeno","B) Contaminación por residuos sólidos","C) Cambio climático","D) Sobrepesca"],
correcta: 1
},
  
{
pregunta:"¿Por qué el plástico es especialmente peligroso para los océanos?",
respuestas:["A) Se disuelve rápidamente","B) Tarda cientos de años en degradarse","C) Es invisible","D) Solo afecta a peces pequeños"],
correcta: 1
},
  
{ 
pregunta: "El océano es importante para la vida en la Tierra porque:",
respuestas:["A) Produce lluvia","B) Almacena sal","C) Regula el clima y ayuda a producir oxígeno","D) Controla los continentes"],
correcta: 2
},
  
{
pregunta: "¿Cuál de estas acciones individuales tiene mayor impacto positivo a largo plazo?",
respuestas:["A) No ir a la playa","B) Cambiar hábitos de consumo diarios","C) Ignorar el problema","D) Comprar más productos “ecológicos” sin investigar"],
correcta: 1
},
  
{
pregunta:"Una comunidad pesca la misma especie sin descanso. ¿Qué consecuencia es más probable?",
respuestas:["A) Aumento de la población","B) Mejora del ecosistema","C) Colapso de la especie por sobrepesca","D) Menor contaminación"],
correcta: 2
},
  
{ 
pregunta: "Los arrecifes de coral se blanquean cuando:",
respuestas: ["A) Reciben demasiada luz","B) El agua se calienta y pierden sus algas simbióticas","C) Hay más peces","D) Aumenta la salinidad"],
correcta: 1
},
  
{
pregunta:"¿Por qué las áreas marinas protegidas son importantes?",
respuestas: ["A) Eliminan la pesca por completo","B) Aumentan el turismo únicamente","C) Permiten que los ecosistemas se recuperen","D) Reducen el oxígeno del agua"],
correcta:2
},
  
{
 pregunta:"El aumento de CO₂ en la atmósfera afecta al océano porque:",
 respuestas:["A) Aumenta las mareas", "B) Reduce la sal", "C) Cambia la química del agua", "D) Elimina las corrientes marinas"],
 correcta:2
 },
  
 {
  pregunta:"¿Cuál es una consecuencia directa de consumir peces contaminados?",
  respuestas:["A) Ninguna", "B) Mejora nutricional", "C) Más oxígeno en el cuerpo", "D) Riesgos para la salud humana"],
 correcta:3
 },
  
 {pregunta:"La acidificación del océano afecta principalmente a:",
  respuestas: ["A) Organismos con conchas y esqueletos de calcio", "B) Tiburones", "C) Mamíferos marinos", "D) Aves marinas"],
  correcta:0
 },
  
 {
 pregunta:"¿Por qué la pérdida de biodiversidad marina es un problema global?",
 respuestas:["A) Debilita la estabilidad de los ecosistemas y la cadena alimentaria","B) Afecta solo a islas","C) Aumenta la pesca industrial","D) Reduce el turismo"],
 correcta: 0
 },
  
 {
 pregunta:"Cuando la temperatura del océano aumenta, muchas especies:",
 respuestas:["A) Evolucionan rápidamente","B) Se adaptan sin problema","C) Migran o mueren al no soportar el cambio","D) Se vuelven más grandes"],
 correcta:2
 }, 
  
 {
  pregunta:" Gran parte del oxígeno del planeta proviene de:",
  respuestas:["A) Fitoplancton marino", "B) Selvas", "C) Árboles tropicales", "D) Plantas del desierto"], 
  correcta:0
 },
  
 {
  pregunta:"¿Cuál es la verdadera solución para salvar el océano?”",
  respuestas:["A) Limpiar basura una vez al año", "B) Confiar solo en la tecnología", "C) Cambiar hábitos humanos, leyes y educación ambiental", "D) Mudarse a otro planeta"],
correcta:2
},
  
];
let preguntaActual = 0;
let puntajeNivel = 0;
let nivelPass = 0;
let fondoActual = 0;
let estado = 0;

let preguntasElemento = document.getElementById("preguntas");
let botonRespuestas  = document.querySelectorAll(".btn-respuestas")

preguntasElemento.textContent = lineas_preguntas[preguntaActual].pregunta;

botonRespuestas.forEach(function(boton, index){
  boton.textContent = lineas_preguntas[preguntaActual].respuestas[index];
  
  boton.addEventListener("click", function(){
    if(index === lineas_preguntas[preguntaActual].correcta){
    puntajeNivel++;
    console.log(puntajeNivel);
    }
    preguntaActual++;
    if( preguntaActual === 5){
      Nivel_2();
    }
    else if(preguntaActual === 10){
      Nivel_3();
    }
    else if(preguntaActual < lineas_preguntas.length){
     mostrarPregunta();
      }
      else{
         Final()
       }
  });
});

document.getElementsByTagName("h1")[0].style.fontSize = "10vw";

let imgGuardian = document.getElementById("guardian")
imgGuardian.style.display = "none"

let sectionCuestionario = document.getElementById("cuestionario")
sectionCuestionario.style.display = "none"

let sectionDialogos = document.getElementById("dialogo")
sectionDialogos.style.display = "none"

let botonInicio = document.getElementById("btn-inicio")
botonInicio.addEventListener("click", dialogos)

let sectionFinal = document.getElementById("final")
sectionFinal.style.display = "none"

let botonSig = document.getElementById("sig")
 botonSig.addEventListener("click", function(){
   moverGuardian1()
   if(estado === 0){
    preguntasElemento.textContent = lineas_preguntas[preguntaActual].pregunta;
   
    botonRespuestas.forEach(function(boton, index){
    boton.textContent = lineas_preguntas[preguntaActual].respuestas[index]})
    preguntasElemento.style.textAlign = 'justify';
    respuestas.style.display = "block";
    botonSig.style.display = "none";
   }
   else if(estado === 1){
     fin_preguntas()
   }
})
botonSig.style.display = "none"

let botonReiniciar = document.getElementById("reiniciar")
botonReiniciar.addEventListener("click", function(){
  history.go(0);
})

let respuestas = document.getElementById("respuestas")
respuestas.style.display = "block"

function dialogos(){
  
  imgGuardian.style.display = "block"
  let sectionInicio = document.getElementById("inicio")
  sectionInicio.style.display = "none"
  
  let sectionDialogos = document.getElementById("dialogo")
  sectionDialogos.style.display = "block"
}

function fin_dialogo(){
  imgGuardian.style.display = "flex"
  imgGuardian.style.top = "125px"
  imgGuardian.style.left = "55%"
  sectionDialogos.style.display = "none"
  sectionCuestionario.style.display = "block"
  presionar = false;
}

function fin_preguntas(){
  let finalText = document.getElementById("finalText")
  if(fondoActual <= -2){//fondo muy malo
    finalText.textContent = "Has fallado en comprender lo que estaba en tus manos. El equilibrio se ha roto… y el océano pagará el precio."
  }
  else if(fondoActual === -1){//fondo malo
    finalText.textContent = "Has dado un pequeño paso… pero no fue suficiente. El daño continúa extendiéndose."
  }
  else if(fondoActual === 1){//fondo bueno
    finalText.textContent = "Has demostrado respeto por estas aguas. Aún queda trabajo por hacer, pero el océano tiene esperanza."
  }
  else if(fondoActual >= 2){//fondo muy bueno
    finalText.textContent = "Has protegido el equilibrio del océano. Pocos logran escuchar su llamado… pero tú lo has hecho."
  }
  
  let resultado = document.getElementById("resultados")
  resultado.textContent = "Niveles pasados:" + nivelPass + "/3"
  sectionCuestionario.style.display = "none"
  sectionFinal.style.display = "block"
  console.log("fondoActual: " + fondoActual)
}

function mostrarPregunta() {
  preguntasElemento.textContent = lineas_preguntas[preguntaActual].pregunta;

  botonRespuestas.forEach(function(boton, index){
    boton.textContent = lineas_preguntas[preguntaActual].respuestas[index];
  });
}

function actualizarFondo(valor) {
  if (valor <= -2) {
    document.body.style.backgroundImage = "url('img/Fondo muy malo.png')"
  } else if (valor === -1) {
    document.body.style.backgroundImage = "url('img/Fondo malo.png')"
  } else if (valor === 0) {
    document.body.style.backgroundImage = "url('img/Fondo normal.jpg')"
  } else if (valor === 1) {
    document.body.style.backgroundImage = "url('img/Fondo bueno.png')"
  } else if (valor >= 2) {
    document.body.style.backgroundImage = "url('img/Fondo muy bueno.png')"
  }
}

function moverGuardian(){
  imgGuardian.style.left = "-7%"
  document.documentElement.style.setProperty("--flotarX", "1")
}

function moverGuardian1(){
  imgGuardian.style.left = "60%"
  document.documentElement.style.setProperty("--flotarX", "-1")
}

function Nivel_2() {
  moverGuardian()
  preguntasElemento.style.textAlign = 'center';
  if(puntajeNivel <= 2){
    preguntasElemento.textContent = "Algo no está bien… el mar sigue sufriendo. Observa mejor lo que ocurre en sus aguas."
    fondoActual--;
    actualizarFondo(fondoActual);
  }
  else if(puntajeNivel >= 3){
  preguntasElemento.textContent = "Buen trabajo. El océano comienza a respirar un poco mejor gracias a tus decisiones. \n-Nivel 2";
    nivelPass++;
    fondoActual++;
    actualizarFondo(fondoActual);
  }
  respuestas.style.display = "none";
  botonSig.style.display = "block";
  puntajeNivel = 0
}

function Nivel_3(){
  moverGuardian()
  preguntasElemento.style.textAlign = 'center';
  if(puntajeNivel <= 2){
  preguntasElemento.textContent = "Las corrientes cambian… pero el océano aún está en peligro. Debes tomar mejores decisiones. \n-Nivel 3";
    fondoActual--;
    actualizarFondo(fondoActual);
  }
  else if(puntajeNivel >= 3){
    preguntasElemento.textContent = "Estás entendiendo el equilibrio del océano. Sigue así, aún queda mucho por proteger. \n-Nivel 3";
     nivelPass++;
    fondoActual++;
    actualizarFondo(fondoActual);
  }
  respuestas.style.display = "none";
  botonSig.style.display = "block";
  puntajeNivel = 0
}

function Final(){
  estado = 1;
  moverGuardian()
  preguntasElemento.style.textAlign = 'center'
  botonSig.textContent = "Ver destino del mar."
  if(puntajeNivel <= 2){
    preguntasElemento.textContent = "El océano sigue debilitándose… pero siempre hay otra oportunidad para protegerlo."
    fondoActual--;
    actualizarFondo(fondoActual);
  }
  else if(puntajeNivel >= 3){
    preguntasElemento.textContent = "Lo lograste. El océano tiene esperanza mientras existan guardianes como tú."
     nivelPass++;
    fondoActual++;
    actualizarFondo(fondoActual);
  }
  respuestas.style.display = "none";
  botonSig.style.display = "block";
  puntajeNivel = 0
}