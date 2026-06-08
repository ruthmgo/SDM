let clientes =
JSON.parse(localStorage.getItem("clientes")) || [];

function nuevoCliente(){

    document.querySelectorAll("input").forEach(
        x => x.value=""
    );

}

function guardarCliente(){

    let cliente={

        codigo:codigo.value,
        nombres:nombres.value,
        apellidos:apellidos.value,
        dni:dni.value,
        fecha:fecha.value,
        genero:genero.value,
        estadoCivil:estadoCivil.value,
        telefono:telefono.value,
        celular:celular.value,
        correo:correo.value,
        direccion:direccion.value,
        referencia:referencia.value

    };

    clientes.push(cliente);

    localStorage.setItem(
        "clientes",
        JSON.stringify(clientes)
    );

    alert("Cliente guardado");

}

function buscarCliente(){

    let cod =
        prompt("Ingrese código");

    let cliente =
        clientes.find(c=>c.codigo===cod);

    if(!cliente){

        alert("No encontrado");
        return;

    }

    codigo.value=cliente.codigo;
    nombres.value=cliente.nombres;
    apellidos.value=cliente.apellidos;
    dni.value=cliente.dni;
    fecha.value=cliente.fecha;
    genero.value=cliente.genero;
    estadoCivil.value=cliente.estadoCivil;
    telefono.value=cliente.telefono;
    celular.value=cliente.celular;
    correo.value=cliente.correo;
    direccion.value=cliente.direccion;
    referencia.value=cliente.referencia;

}

function eliminarCliente(){

    let cod = codigo.value;

    clientes =
    clientes.filter(c=>c.codigo!==cod);

    localStorage.setItem(
        "clientes",
        JSON.stringify(clientes)
    );

    alert("Eliminado");

}

function limpiarCliente(){

    location.reload();

}