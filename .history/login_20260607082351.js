let usuarios = [];

document.addEventListener("DOMContentLoaded", async () => {

    await cargarUsuarios();

    recordarSesion();

});

async function cargarUsuarios() {

    try {

        const respuesta =
            await fetch("usuarios.json");

        usuarios =
            await respuesta.json();

        const combo =
            document.getElementById("usuario");

        usuarios.forEach(usuario => {

            const opcion =
                document.createElement("option");

            opcion.value =
                usuario.usuario;

            opcion.textContent =
                usuario.usuario;

            combo.appendChild(opcion);

        });

    }
    catch(error){

        console.error(error);

    }

}

function ingresar(){

    const usuario =
        document.getElementById("usuario").value;

    const password =
        document.getElementById("password").value;

    const rol =
        document.getElementById("rol").value;

    const mensaje =
        document.getElementById("mensaje");

    const encontrado =
        usuarios.find(u =>

            u.usuario === usuario &&
            u.password === password &&
            u.rol === rol &&
            u.estado === true

        );

    if(encontrado){

        mensaje.className = "ok";

        mensaje.textContent =
            "Acceso autorizado";

        guardarSesion(encontrado);

        setTimeout(() => {

            window.location.href =
                "clientes.html";

        },1000);

    }
    else{

        mensaje.className = "error";

        mensaje.textContent =
            "Usuario o contraseña incorrecta";

    }

}

function guardarSesion(usuario){

    if(document.getElementById("recordar").checked){

        localStorage.setItem(
            "usuarioActivo",
            JSON.stringify(usuario)
        );

    }

}

function recordarSesion(){

    const datos =
        localStorage.getItem("usuarioActivo");

    if(!datos) return;

    const usuario =
        JSON.parse(datos);

    document.getElementById("usuario").value =
        usuario.usuario;

    document.getElementById("rol").value =
        usuario.rol;

    document.getElementById("recordar").checked =
        true;

}

function salirSistema(){

    if(confirm("¿Desea salir del sistema?")){

        window.close();

    }

}