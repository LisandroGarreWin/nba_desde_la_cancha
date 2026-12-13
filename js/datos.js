document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("botonDato");
    const papel = document.getElementById("datoPapel");
    const texto = document.getElementById("textoDato");
    const cerrar = document.getElementById("cerrarDato");

    if (!boton || !papel || !texto || !cerrar) return;

    const datos = [
        "El básquet fue creado por James Naismith en 1891, antes de que existiera la NBA.",
        "La liga comenzó en 1946 con el nombre Basketball Association of America (BAA).",
        "La denominación NBA apareció en 1949, después de la unión entre la BAA y la NBL.",
        "El primer partido de la BAA se jugó entre Toronto Huskies y New York Knickerbockers.",
        "El reloj de posesión de 24 segundos se incorporó en 1954 para darle más ritmo al juego.",
        "La línea de tres puntos llegó a la NBA en la temporada 1979-80.",
        "La NBA tiene treinta franquicias: quince en la Conferencia Este y quince en la Oeste.",
        "Un partido NBA se divide en cuatro cuartos de doce minutos.",
        "En cancha hay cinco jugadores por equipo al mismo tiempo.",
        "Un lanzamiento convertido desde fuera de la línea de triple vale tres puntos.",
        "Cada tiro libre convertido suma un punto.",
        "En la NBA un jugador queda descalificado al cometer seis faltas personales.",
        "El equipo que ataca tiene ocho segundos para cruzar la mitad de cancha.",
        "La altura reglamentaria del aro es de 3,05 metros.",
        "La cancha NBA mide 28,65 metros de largo por 15,24 metros de ancho, aproximadamente.",
        "El primer All-Star Game de la NBA se realizó en 1951.",
        "La WNBA disputó su primera temporada en 1997.",
        "La fusión de la NBA con la ABA se concretó en 1976 e incorporó cuatro franquicias.",
        "El Dream Team de Estados Unidos participó en los Juegos Olímpicos de Barcelona 1992.",
        "El trofeo del campeón lleva el nombre de Larry O’Brien desde 1984.",
        "Boston Celtics consiguió su campeonato número 18 en 2024 y quedó como la franquicia más ganadora.",
        "Los Angeles Lakers tienen diecisiete campeonatos de la NBA.",
        "New York Knicks ganó su tercer título en 2026, después de los campeonatos de 1970 y 1973.",
        "Golden State Warriors ganó 73 partidos de temporada regular en 2015-16, un récord para una temporada de 82 juegos.",
        "Chicago Bulls consiguió dos tricampeonatos en los años noventa: de 1991 a 1993 y de 1996 a 1998.",
        "Michael Jordan ganó seis premios MVP de las Finales, uno por cada campeonato que consiguió con Chicago.",
        "Kareem Abdul-Jabbar ganó seis veces el premio MVP de temporada regular.",
        "Dirk Nowitzki fue el primer jugador nacido en Europa en ganar el MVP de temporada regular, en 2007.",
        "Wilt Chamberlain anotó cien puntos en un partido en 1962, la mayor marca individual de la NBA.",
        "La temporada 2025-26 terminó con New York Knicks campeón y Jalen Brunson como MVP de las Finales."
    ];

    let pendientes = [];

    // Se mezclan los datos y se evita repetir uno hasta que hayan aparecido todos.
    function mezclar(lista) {
        const copia = [...lista];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    function mostrarDato() {
        if (pendientes.length === 0) pendientes = mezclar(datos);
        texto.textContent = pendientes.pop();
        papel.hidden = false;
        boton.setAttribute("aria-expanded", "true");
    }

    function ocultarDato() {
        papel.hidden = true;
        boton.setAttribute("aria-expanded", "false");
    }

    boton.addEventListener("click", () => {
        if (papel.hidden) mostrarDato();
        else ocultarDato();
    });
    cerrar.addEventListener("click", ocultarDato);
});
