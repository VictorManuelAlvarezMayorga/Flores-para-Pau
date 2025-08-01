// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos con letra y tiempo (en segundos)
var lyricsData = [
  { text: "Tiempo aquel, viendo a la distancia", time: 9 },
  { text: "Tiempo fue viendo al interior", time: 14 },
  { text: "Tiempo que no me imaginaba", time: 19 },
  { text: "Lo que me perdí", time: 23 },
  { text: "Y hoy aquí, viendo las estrellas", time: 29 },
  { text: "Y hoy aquí, todo es claridad", time: 34 },
  { text: "Desde aquí ya puedo ver", time: 38 },
  { text: "Que es donde debo estar", time: 43 },
  { text: "Y la luz encuentro al fin", time: 47 },
  { text: "Se aclaró aquella niebla", time: 52 },
  { text: "Y la luz encuentro al fin", time: 57 },
  { text: "Ahora el cielo es azul", time: 61 },
  { text: "Es real brillando así", time: 66 },
  { text: "Ya cambió la vida entera", time: 71 },
  { text: "Esta vez todo es diferente", time: 79 },
  { text: "Veo en ti la luz", time: 84 },

  { text: "Tiempo aquel, persiguiendo un sueño", time: 114 },
  { text: "Tiempo fue en la oscuridad", time: 119 },
  { text: "Tiempo que no había visto cómo", time: 124 },
  { text: "Es la realidad", time: 128 },
  { text: "Ella aquí luce como estrella", time: 133 },
  { text: "Ella aquí, todo es claridad", time: 138 },
  { text: "Si aquí está es fácil ver", time: 143 },
  { text: "Que aquí hoy quiero estar", time: 147 },
  { text: "Y la luz encuentro al fin", time: 151 },
  { text: "Se aclaró aquella niebla", time: 156 },
  { text: "Y la luz encuentro al fin", time: 160 },
  { text: "Ahora el cielo es azul", time: 165 },
  { text: "Es real brillando así", time: 169 },
  { text: "Ya cambió la vida entera", time: 174 },
  { text: "Esta vez todo es diferente", time: 181 },
  { text: "Veo en ti la luz", time: 187 },
  { text: "Veo en ti...", time: 196 },
  { text: "La luz", time: 197 }
];

// Mostrar letra sincronizada
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 5
  );

  if (currentLine) {
    var fadeInDuration = 0.3;
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 500); // más sensible

// Ocultar título después de 3 minutos (180000 ms)
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 182500);
