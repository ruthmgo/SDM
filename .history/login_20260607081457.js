async function ingresar(){

    const usuario =
        document.getElementById("usuario").value;

    const password =
        document.getElementById("password").value;

    const datos =
        await fetch("data/usuarios.json");

    const usuarios =
        await datos.json();

    const encontrado =
        usuarios.find(u =>
            u.usuario === usuario &&
            u.password === password
        );

    if(encontrado){
        window.location =
        "clientes.html";
    }
    else{
        alert("Credenciales incorrectas");
    }
}