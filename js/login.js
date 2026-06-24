// RUTA GIT: https://github.com/javiivbo/EVA02.git

let boton = document.getElementById("btnIngresar")
const contenedorErrores = document.getElementById("errores");

boton.addEventListener("click", function(){
    console.log("HICISTE CLICK")
    contenedorErrores.innerHTML="";

    let usuarioCorrecto = "javiera.bustos";
    let claveCorrecta = "JS2026JB02";

    let usuario = document.getElementById("usuario").value;
    let clave = document.getElementById("password").value;
    let errores = [];

    if (usuario === "" || clave ===""){
        errores.push("Debes completar todos los campos");
        // errores.style.color = "orange";
    }
    
    if(usuario != usuarioCorrecto || clave !=claveCorrecta){
        errores.push("Usuario o contraseña incorrectos");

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
        usuario
    };

    localStorage.setItem(
        "paciente",
        JSON.stringify(paciente)

    );

    window.location.href = "formulario.html"
});

