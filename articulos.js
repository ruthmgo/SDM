let articulos =
JSON.parse(
localStorage.getItem("articulos")
) || [];

function nuevoArticulo(){

    document
    .querySelectorAll("input")
    .forEach(x=>x.value="");

}

function guardarArticulo(){

    let articulo = {

        codigo: codigo.value,
        codigoAlternativo:
            codigoAlternativo.value,

        descripcion:
            descripcion.value,

        familia:
            familia.value,

        subfamilia:
            subfamilia.value,

        marca:
            marca.value,

        ubicacion:
            ubicacion.value,

        unidad:
            unidad.value,

        moneda:
            moneda.value,

        peso:
            peso.value,

        stockMin:
            stockMin.value,

        stockMax:
            stockMax.value,

        stockActual:
            stockActual.value,

        precioCosto:
            precioCosto.value,

        precioVenta:
            precioVenta.value,

        proveedor:
            proveedor.value
    };

    let existe =
    articulos.find(a =>
    a.codigo === articulo.codigo);

    if(existe){

        alert(
        "Ya existe ese código");

        return;
    }

    articulos.push(articulo);

    localStorage.setItem(
        "articulos",
        JSON.stringify(articulos)
    );

    alert(
    "Artículo guardado correctamente");

}

function buscarArticulo(){

    let codigoBuscar =
    prompt("Ingrese código");

    let articulo =
    articulos.find(
    a => a.codigo === codigoBuscar);

    if(!articulo){

        alert("No encontrado");
        return;
    }

    codigo.value =
        articulo.codigo;

    codigoAlternativo.value =
        articulo.codigoAlternativo;

    descripcion.value =
        articulo.descripcion;

    familia.value =
        articulo.familia;

    subfamilia.value =
        articulo.subfamilia;

    marca.value =
        articulo.marca;

    ubicacion.value =
        articulo.ubicacion;

    unidad.value =
        articulo.unidad;

    moneda.value =
        articulo.moneda;

    peso.value =
        articulo.peso;

    stockMin.value =
        articulo.stockMin;

    stockMax.value =
        articulo.stockMax;

    stockActual.value =
        articulo.stockActual;

    precioCosto.value =
        articulo.precioCosto;

    precioVenta.value =
        articulo.precioVenta;

    proveedor.value =
        articulo.proveedor;
}

function eliminarArticulo(){

    let cod = codigo.value;

    if(!cod){

        alert(
        "Seleccione artículo");
        return;
    }

    articulos =
    articulos.filter(
    a => a.codigo !== cod);

    localStorage.setItem(
        "articulos",
        JSON.stringify(articulos)
    );

    alert("Eliminado");

    nuevoArticulo();

}

function imprimirArticulo(){

    window.print();

}