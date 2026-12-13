document.addEventListener("DOMContentLoaded", () => {
    const app = document.getElementById("juegoApp");
    if (!app) return;

    const inicio = document.getElementById("pantallaInicio");
    const pregunta = document.getElementById("pantallaPregunta");
    const final = document.getElementById("pantallaFinal");
    const botonComenzar = document.getElementById("comenzarJuego");
    const botonSiguiente = document.getElementById("siguientePregunta");
    const botonReiniciar = document.getElementById("volverJugar");
    const textoPregunta = document.getElementById("textoPregunta");
    const opciones = document.getElementById("opcionesJuego");
    const resultado = document.getElementById("resultadoRespuesta");
    const numeroPregunta = document.getElementById("numeroPregunta");
    const reloj = document.getElementById("relojJuego");
    const barra = document.getElementById("barraTiempo");
    const puntajeActual = document.getElementById("puntajeActual");
    const puntajeFinal = document.getElementById("puntajeFinal");
    const mensajeFinal = document.getElementById("mensajeFinal");
    const tituloResultado = document.getElementById("tituloResultado");

    const bancoPreguntas = [
        { pregunta: "¿En qué año comenzó la liga que luego se convirtió en la NBA?", opciones: ["1936", "1946", "1954", "1960"], correcta: 1, explicacion: "La BAA comenzó en 1946 y en 1949 adoptó el nombre NBA." },
        { pregunta: "¿Cómo se llamaba originalmente la liga en 1946?", opciones: ["ABA", "NBL", "BAA", "FIBA"], correcta: 2, explicacion: "Su nombre inicial fue Basketball Association of America (BAA)." },
        { pregunta: "¿En qué año se incorporó el reloj de posesión de 24 segundos?", opciones: ["1949", "1954", "1967", "1979"], correcta: 1, explicacion: "El reloj de 24 segundos se incorporó en 1954." },
        { pregunta: "¿En qué temporada llegó la línea de tres puntos a la NBA?", opciones: ["1970-71", "1976-77", "1979-80", "1984-85"], correcta: 2, explicacion: "La línea de tres puntos se incorporó en la temporada 1979-80." },
        { pregunta: "¿Cuántos minutos dura cada cuarto de un partido NBA?", opciones: ["10", "11", "12", "15"], correcta: 2, explicacion: "Los partidos NBA tienen cuatro cuartos de doce minutos." },
        { pregunta: "¿Cuántos jugadores de cada equipo están en cancha al mismo tiempo?", opciones: ["4", "5", "6", "7"], correcta: 1, explicacion: "Cada equipo juega con cinco jugadores en cancha." },
        { pregunta: "¿Cuánto vale un lanzamiento convertido desde fuera de la línea de triple?", opciones: ["1 punto", "2 puntos", "3 puntos", "4 puntos"], correcta: 2, explicacion: "Un triple convertido suma tres puntos." },
        { pregunta: "¿Cuánto vale un tiro libre convertido?", opciones: ["1 punto", "2 puntos", "3 puntos", "Depende de la falta"], correcta: 0, explicacion: "Cada tiro libre convertido suma un punto." },
        { pregunta: "¿Cuánto tiempo tiene un equipo para lanzar al aro?", opciones: ["14 segundos", "20 segundos", "24 segundos", "30 segundos"], correcta: 2, explicacion: "El reloj de posesión estándar de la NBA es de 24 segundos." },
        { pregunta: "¿Cuánto tiempo tiene un equipo para cruzar la mitad de cancha?", opciones: ["5 segundos", "8 segundos", "10 segundos", "12 segundos"], correcta: 1, explicacion: "El equipo debe avanzar la pelota a campo ofensivo dentro de ocho segundos." },
        { pregunta: "¿Con cuántas faltas personales queda descalificado un jugador en NBA?", opciones: ["4", "5", "6", "7"], correcta: 2, explicacion: "En la NBA un jugador queda fuera al llegar a seis faltas personales." },
        { pregunta: "¿A qué altura está el aro reglamentario?", opciones: ["2,75 m", "3,05 m", "3,25 m", "3,50 m"], correcta: 1, explicacion: "El aro está a 3,05 metros del suelo." },
        { pregunta: "¿Cuántas franquicias tiene la NBA?", opciones: ["28", "30", "32", "34"], correcta: 1, explicacion: "La liga está formada por treinta franquicias." },
        { pregunta: "¿En qué ciudad jugó el Dream Team de los Juegos Olímpicos de 1992?", opciones: ["Atlanta", "Los Ángeles", "Barcelona", "Atenas"], correcta: 2, explicacion: "El Dream Team compitió en los Juegos Olímpicos de Barcelona 1992." },
        { pregunta: "¿En qué año se realizó el primer All-Star Game de la NBA?", opciones: ["1946", "1951", "1960", "1976"], correcta: 1, explicacion: "El primer All-Star Game se jugó en 1951." },
        { pregunta: "¿En qué año comenzó la WNBA?", opciones: ["1989", "1992", "1997", "2001"], correcta: 2, explicacion: "La WNBA disputó su primera temporada en 1997." },
        { pregunta: "¿En qué año se concretó la fusión entre NBA y ABA?", opciones: ["1969", "1973", "1976", "1981"], correcta: 2, explicacion: "La fusión se concretó en 1976 y cuatro equipos de la ABA se incorporaron a la NBA." },
        { pregunta: "¿Qué equipo fue campeón de la NBA en 2026?", opciones: ["Boston Celtics", "New York Knicks", "Oklahoma City Thunder", "San Antonio Spurs"], correcta: 1, explicacion: "New York Knicks derrotó a San Antonio Spurs en las Finales de 2026." },
        { pregunta: "¿Quién fue el MVP de las Finales de 2026?", opciones: ["Jalen Brunson", "Victor Wembanyama", "Karl-Anthony Towns", "Shai Gilgeous-Alexander"], correcta: 0, explicacion: "Jalen Brunson recibió el premio al MVP de las Finales de 2026." },
        { pregunta: "¿Quién ganó el MVP de temporada regular 2025-26?", opciones: ["Nikola Jokić", "Luka Dončić", "Shai Gilgeous-Alexander", "Jayson Tatum"], correcta: 2, explicacion: "Shai Gilgeous-Alexander ganó el MVP 2025-26, su segundo consecutivo." },
        { pregunta: "¿Quién fue elegido Rookie of the Year 2025-26?", opciones: ["VJ Edgecombe", "Cooper Flagg", "Dylan Harper", "Kon Knueppel"], correcta: 1, explicacion: "Cooper Flagg fue elegido Rookie of the Year de la temporada 2025-26." },
        { pregunta: "¿Quién anotó 100 puntos en un solo partido NBA?", opciones: ["Kobe Bryant", "Michael Jordan", "Wilt Chamberlain", "LeBron James"], correcta: 2, explicacion: "Wilt Chamberlain anotó 100 puntos en 1962." },
        { pregunta: "¿Quién es el máximo anotador histórico de temporada regular?", opciones: ["Kareem Abdul-Jabbar", "LeBron James", "Karl Malone", "Kobe Bryant"], correcta: 1, explicacion: "LeBron James superó la marca de Kareem Abdul-Jabbar y quedó primero." },
        { pregunta: "¿Quién lidera el registro histórico de asistencias?", opciones: ["Magic Johnson", "Chris Paul", "Jason Kidd", "John Stockton"], correcta: 3, explicacion: "John Stockton mantiene la marca histórica de asistencias de temporada regular." },
        { pregunta: "¿Quién lidera el registro histórico de robos?", opciones: ["John Stockton", "Gary Payton", "Michael Jordan", "Jason Kidd"], correcta: 0, explicacion: "John Stockton también lidera el registro de robos de temporada regular." },
        { pregunta: "¿Quién es el líder histórico de tapones?", opciones: ["Dikembe Mutombo", "Kareem Abdul-Jabbar", "Hakeem Olajuwon", "Shaquille O’Neal"], correcta: 2, explicacion: "Hakeem Olajuwon es el líder histórico de tapones registrados en temporada regular." },
        { pregunta: "¿Quién tiene el récord de triples convertidos de carrera?", opciones: ["Ray Allen", "Stephen Curry", "James Harden", "Klay Thompson"], correcta: 1, explicacion: "Stephen Curry es el líder histórico de triples convertidos." },
        { pregunta: "¿Qué franquicia tiene más campeonatos NBA?", opciones: ["Los Angeles Lakers", "Chicago Bulls", "Boston Celtics", "Golden State Warriors"], correcta: 2, explicacion: "Boston Celtics suma 18 títulos, el mayor total de la liga." },
        { pregunta: "¿Qué equipo ganó 73 partidos en la temporada regular 2015-16?", opciones: ["Chicago Bulls", "Golden State Warriors", "San Antonio Spurs", "Miami Heat"], correcta: 1, explicacion: "Golden State Warriors ganó 73 partidos, récord en una temporada regular de 82 juegos." },
        { pregunta: "¿Qué equipo consiguió dos tricampeonatos durante los años noventa?", opciones: ["Chicago Bulls", "Houston Rockets", "Los Angeles Lakers", "Detroit Pistons"], correcta: 0, explicacion: "Chicago Bulls ganó tres títulos consecutivos entre 1991 y 1993 y volvió a hacerlo de 1996 a 1998." }
    ];

    let preguntasPartida = [];
    let indice = 0;
    let puntaje = 0;
    let segundos = 15;
    let intervalo = null;
    let respondida = false;

    function mezclar(lista) {
        const copia = [...lista];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    function detenerReloj() {
        if (intervalo) clearInterval(intervalo);
        intervalo = null;
    }

    function mostrarPantalla(elemento) {
        [inicio, pregunta, final].forEach((pantalla) => { pantalla.hidden = pantalla !== elemento; });
    }

    function actualizarReloj() {
        reloj.textContent = segundos;
        barra.style.width = `${(segundos / 15) * 100}%`;
        barra.parentElement.setAttribute("aria-valuenow", String(segundos));
    }

    function iniciarReloj() {
        detenerReloj();
        segundos = 15;
        actualizarReloj();
        intervalo = setInterval(() => {
            segundos--;
            actualizarReloj();
            if (segundos <= 0) {
                detenerReloj();
                resolverPregunta(null);
            }
        }, 1000);
    }

    function comenzarPartida() {
        preguntasPartida = mezclar(bancoPreguntas).slice(0, 10);
        indice = 0;
        puntaje = 0;
        mostrarPantalla(pregunta);
        mostrarPregunta();
    }

    function mostrarPregunta() {
        respondida = false;
        const actual = preguntasPartida[indice];
        numeroPregunta.textContent = `PREGUNTA ${indice + 1} DE 10`;
        textoPregunta.textContent = actual.pregunta;
        resultado.textContent = "";
        puntajeActual.textContent = `Puntaje: ${puntaje}`;
        botonSiguiente.disabled = true;
        botonSiguiente.textContent = indice === 9 ? "Ver resultado" : "Siguiente";
        opciones.replaceChildren();

        actual.opciones.forEach((opcion, posicion) => {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "opcion-juego";
            boton.textContent = `${String.fromCharCode(65 + posicion)}. ${opcion}`;
            boton.addEventListener("click", () => resolverPregunta(posicion));
            opciones.appendChild(boton);
        });
        iniciarReloj();
    }

    function resolverPregunta(seleccion) {
        if (respondida) return;
        respondida = true;
        detenerReloj();
        const actual = preguntasPartida[indice];
        const botones = Array.from(opciones.querySelectorAll("button"));
        botones.forEach((boton, posicion) => {
            boton.disabled = true;
            if (posicion === actual.correcta) boton.classList.add("correcta");
            if (seleccion === posicion && seleccion !== actual.correcta) boton.classList.add("incorrecta");
        });

        if (seleccion === actual.correcta) {
            puntaje++;
            resultado.textContent = `¡Correcto! ${actual.explicacion}`;
        } else if (seleccion === null) {
            resultado.textContent = `Se terminó el tiempo. ${actual.explicacion}`;
        } else {
            resultado.textContent = `No era esa opción. ${actual.explicacion}`;
        }
        puntajeActual.textContent = `Puntaje: ${puntaje}`;
        botonSiguiente.disabled = false;
    }

    function avanzar() {
        if (!respondida) return;
        if (indice < 9) {
            indice++;
            mostrarPregunta();
        } else {
            terminarPartida();
        }
    }

    function terminarPartida() {
        detenerReloj();
        mostrarPantalla(final);
        puntajeFinal.textContent = `${puntaje} / 10`;
        if (puntaje >= 8) {
            tituloResultado.textContent = "¡Gran conocimiento de la NBA!";
            mensajeFinal.textContent = "Reconocés muchos datos de la liga. Podés volver a jugar para recibir otra oportunidad.";
        } else if (puntaje >= 5) {
            tituloResultado.textContent = "Buen partido";
            mensajeFinal.textContent = "Tenés una buena base. Probá otra ronda: las preguntas cambian en cada partida.";
        } else {
            tituloResultado.textContent = "Hay más NBA para descubrir";
            mensajeFinal.textContent = "Recorré las secciones del sitio y volvé a intentarlo con una nueva selección de preguntas.";
        }
    }

    botonComenzar.addEventListener("click", comenzarPartida);
    botonSiguiente.addEventListener("click", avanzar);
    botonReiniciar.addEventListener("click", () => {
        mostrarPantalla(inicio);
        detenerReloj();
    });
});
