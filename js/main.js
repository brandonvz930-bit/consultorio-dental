const form = document.getElementById("form-cita");
const msg = document.getElementById("mensaje");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const tel = document.getElementById("telefono").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const servicio = document.getElementById("servicio").value;

    if (!nombre || !tel || !correo || !servicio) {
        msg.textContent = "Todos los campos son obligatorios.";
        msg.style.color = "red";
        return;
    }

    if (tel.length !== 10) {
        msg.textContent = "El teléfono debe tener 10 dígitos.";
        msg.style.color = "red";
        return;
    }

    msg.textContent = "Cita registrada con éxito 💚";
    msg.style.color = "green";
    form.reset();
});
