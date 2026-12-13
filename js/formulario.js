document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formularioContacto");
    if (!formulario) return;

    const EMAIL_DESTINO = "lisandrogarre@gmail.com";

    const campos = {
        nombre: document.getElementById("nombre"),
        email: document.getElementById("email"),
        asunto: document.getElementById("asunto"),
        mensaje: document.getElementById("mensaje")
    };
    const estado = document.getElementById("estadoFormulario");
    const botonEnviar = document.getElementById("enviarFormulario");
    const contador = document.getElementById("contadorMensaje");

    const errores = {
        nombre: document.getElementById("errorNombre"),
        email: document.getElementById("errorEmail"),
        asunto: document.getElementById("errorAsunto"),
        mensaje: document.getElementById("errorMensaje")
    };

    function limpiarErrores() {
        Object.keys(campos).forEach((clave) => {
            campos[clave].classList.remove("is-invalid");
            campos[clave].removeAttribute("aria-invalid");
            errores[clave].textContent = "";
        });
        estado.textContent = "";
        estado.classList.remove("error-envio");
    }

    function marcarError(clave, mensaje) {
        campos[clave].classList.add("is-invalid");
        campos[clave].setAttribute("aria-invalid", "true");
        errores[clave].textContent = mensaje;
    }

    function validarFormulario() {
        limpiarErrores();
        let valido = true;
        const nombre = campos.nombre.value.trim();
        const email = campos.email.value.trim();
        const mensaje = campos.mensaje.value.trim();
        const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (nombre.length < 3) {
            marcarError("nombre", "Ingresá tu nombre y apellido (al menos 3 caracteres).");
            valido = false;
        }
        if (!patronEmail.test(email)) {
            marcarError("email", "Ingresá una dirección de correo válida.");
            valido = false;
        }
        if (!campos.asunto.value) {
            marcarError("asunto", "Elegí un asunto para tu mensaje.");
            valido = false;
        }
        if (mensaje.length < 15) {
            marcarError("mensaje", "El mensaje debe tener al menos 15 caracteres.");
            valido = false;
        }
        return valido;
    }

    campos.mensaje.addEventListener("input", () => {
        contador.textContent = `${campos.mensaje.value.length} / 1200`;
    });

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        if (!validarFormulario()) {
            estado.textContent = "Revisá los campos marcados antes de enviar.";
            estado.classList.add("error-envio");
            return;
        }

        if (EMAIL_DESTINO === "lisandrogarre@gmail.com") {
            estado.textContent = "Los datos son válidos. Para activar el envío, reemplazá EMAIL_DESTINO en js/formulario.js por tu correo y confirmá el primer mensaje de FormSubmit.";
            return;
        }

        const datos = {
            nombre: campos.nombre.value.trim(),
            email: campos.email.value.trim(),
            asunto: campos.asunto.value,
            mensaje: campos.mensaje.value.trim(),
            _subject: "Nuevo mensaje desde el sitio NBA",
            _template: "table",
            _captcha: "false"
        };

        botonEnviar.disabled = true;
        botonEnviar.textContent = "Enviando...";
        estado.textContent = "Enviando el mensaje...";

        try {
            const respuesta = await fetch(`https://formsubmit.co/ajax/${EMAIL_DESTINO}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(datos)
            });
            const resultado = await respuesta.json();
            if (!respuesta.ok || resultado.success === false) {
                throw new Error("No se pudo completar el envío.");
            }
            formulario.reset();
            contador.textContent = "0 / 1200";
            limpiarErrores();
            estado.textContent = "El mensaje fue enviado. ¡Gracias por escribir!";
        } catch (error) {
            estado.textContent = "No se pudo enviar el mensaje. Revisá la conexión o intentá nuevamente más tarde.";
            estado.classList.add("error-envio");
        } finally {
            botonEnviar.disabled = false;
            botonEnviar.textContent = "Enviar mensaje";
        }
    });
});
