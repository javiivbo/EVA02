// Implementar página de éxito

const paciente = JSON.parse(localStorage.getItem("paciente"));

document.getElementById("nombrePaciente").textContent = paciente.nombre;
document.getElementById("edadPaciente").textContent = paciente.edad;
document.getElementById("especialidadPaciente").textContent = paciente.especialidad;
document.getElementById("fechaPaciente").textContent = paciente.fecha;
document.getElementById("horaPaciente").textContent = paciente.hora;



const btnCerrar = document.getElementById("btnCerrar");


btnCerrar.addEventListener("click",() => {
    localStorage.removeItem("pacienre");
    window.location.href = "login.html";
});