const paciente = JSON.parse(localStorage.getItem("paciente"));

document.getElementById("nombreUsuario").textContent = paciente.usuario;

console.log("hola")
const btnGuardar = document.getElementById("btnGuardar");
const contenedorErrores = document.getElementById("errores");

btnGuardar.addEventListener("click",() => {
    console.log("hiciste click")    
    contenedorErrores.innerHTML="";

    const nombre = document.getElementById("nombre").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const especialidad = document.getElementById("especialidad").value.trim();
    const fecha = document.getElementById("fecha").value.trim();
    const hora = document.getElementById("hora").value.trim();
    const motivo = document.getElementById("motivo").value.trim();

    let errores = [];

    if (nombre === ""){
        errores.push("Debes ingresar un nombre");
    }
    if (edad === ""){
        errores.push("Debes seleccionar tu edad");
    }
    if (especialidad === ""){
        errores.push("Debes seleccionar una especialidad");
    }
    if (fecha === ""){
        errores.push("Debes seleccionar una fecha");
    }
    if (motivo === ""){
        errores.push("Debes indicar el motivo de consulta");
    }
    if (edad>90 || edad<18){
        errores.push("Tu edad está fuera del rango permitido")
    }

    if (errores.length > 0){
        contenedorErrores.innerHTML = `
            <ul>
                ${errores.map(error => `<li>${error}</li>`).join("")}
            </ul>
        `;

        return;
    }

    const paciente = {

        nombre,
        edad,
        especialidad,
        fecha,
        hora,
        motivo
    };

    localStorage.setItem(
        "paciente",
        JSON.stringify(paciente)
    );

    window.location.href = "exito.html";
})