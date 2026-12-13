document.addEventListener("DOMContentLoaded", () => {
    const tarjetas = Array.from(document.querySelectorAll(".tarjeta-galeria"));
    const filtros = Array.from(document.querySelectorAll("[data-filtro]"));
    const modalElemento = document.getElementById("modalGaleria");

    if (!tarjetas.length || !modalElemento || !window.bootstrap) return;

    const modal = bootstrap.Modal.getOrCreateInstance(modalElemento);
    const imagenModal = document.getElementById("imagenModalGaleria");
    const tituloModal = document.getElementById("tituloModalGaleria");
    const descripcionModal = document.getElementById("descripcionModalGaleria");
    const posicionModal = document.getElementById("posicionGaleria");
    const anterior = document.getElementById("galeriaAnterior");
    const siguiente = document.getElementById("galeriaSiguiente");
    const contador = document.getElementById("contadorGaleria");

    let filtroActual = "todas";
    let imagenActual = 0;

    function tarjetasVisibles() {
        return tarjetas.filter((tarjeta) => !tarjeta.hidden);
    }

    function aplicarFiltro(filtro) {
        filtroActual = filtro;
        tarjetas.forEach((tarjeta) => {
            tarjeta.hidden = filtro !== "todas" && tarjeta.dataset.categoria !== filtro;
        });
        filtros.forEach((boton) => {
            const activo = boton.dataset.filtro === filtro;
            boton.classList.toggle("activo", activo);
            boton.setAttribute("aria-pressed", String(activo));
        });
        const total = tarjetasVisibles().length;
        contador.textContent = `${total} ${total === 1 ? "imagen" : "imágenes"}`;
    }

    function abrirImagen(indice) {
        const visibles = tarjetasVisibles();
        if (!visibles.length) return;
        imagenActual = (indice + visibles.length) % visibles.length;
        const tarjeta = visibles[imagenActual];
        const imagen = tarjeta.querySelector("img");
        tituloModal.textContent = tarjeta.dataset.titulo;
        descripcionModal.textContent = tarjeta.dataset.descripcion;
        imagenModal.src = imagen.getAttribute("src");
        imagenModal.alt = imagen.alt;
        posicionModal.textContent = `${imagenActual + 1} / ${visibles.length}`;
        anterior.disabled = visibles.length < 2;
        siguiente.disabled = visibles.length < 2;
        modal.show();
    }

    filtros.forEach((boton) => {
        boton.addEventListener("click", () => aplicarFiltro(boton.dataset.filtro));
    });

    tarjetas.forEach((tarjeta) => {
        tarjeta.querySelector(".galeria-abrir").addEventListener("click", () => {
            const indice = tarjetasVisibles().indexOf(tarjeta);
            abrirImagen(indice);
        });
    });

    anterior.addEventListener("click", () => abrirImagen(imagenActual - 1));
    siguiente.addEventListener("click", () => abrirImagen(imagenActual + 1));
    aplicarFiltro(filtroActual);
});
