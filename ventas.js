let articulos =
JSON.parse(
localStorage.getItem("articulos")
) || [];

let clientes =
JSON.parse(
localStorage.getItem("clientes")
) || [];

let detalleVenta = [];

window.onload = () => {

cargarClientes();

generarNumero();

document.getElementById("fechaVenta").value =
new Date().toISOString().split("T")[0];

};

function cargarClientes(){

const combo =
document.getElementById("clienteVenta");

clientes.forEach(c=>{

let option =
document.createElement("option");

option.value =
c.codigo;

option.textContent =
c.nombres + " " + c.apellidos;

combo.appendChild(option);

});

}

function generarNumero(){

let numero =
Math.floor(Math.random()*100000);

document.getElementById(
"numeroVenta"
).value = numero;

}

function buscarArticulo(){

let codigo =
document.getElementById(
"codigoArticulo"
).value;

let articulo =
articulos.find(
a=>a.codigo===codigo
);

if(!articulo){

alert("Artículo no encontrado");
return;

}

document.getElementById(
"descripcionArticulo"
).value =
articulo.descripcion;

}

function agregarArticulo(){

let codigo =
codigoArticulo.value;

let articulo =
articulos.find(
a=>a.codigo===codigo
);

if(!articulo){

alert("Artículo inválido");
return;

}

let cantidad =
parseInt(
cantidadArticulo.value
);

let subtotal =
cantidad *
parseFloat(
articulo.precioVenta
);

detalleVenta.push({

codigo:
articulo.codigo,

descripcion:
articulo.descripcion,

cantidad,

precio:
articulo.precioVenta,

subtotal

});

dibujarTabla();

}

function dibujarTabla(){

let tbody =
document.querySelector(
"#tablaVenta tbody"
);

tbody.innerHTML = "";

detalleVenta.forEach(
(item,index)=>{

let fila =

`
<tr>

<td>${item.codigo}</td>

<td>${item.descripcion}</td>

<td>${item.cantidad}</td>

<td>S/. ${item.precio}</td>

<td>S/. ${item.subtotal.toFixed(2)}</td>

<td>

<button
onclick="eliminarLinea(${index})">

❌

</button>

</td>

</tr>
`;

tbody.innerHTML += fila;

});

calcularTotales();

}

function eliminarLinea(index){

detalleVenta.splice(index,1);

dibujarTabla();

}

function calcularTotales(){

let subtotal =

detalleVenta.reduce(
(acc,item)=>
acc + item.subtotal,
0
);

let igv =
subtotal * 0.18;

let total =
subtotal + igv;

document.getElementById(
"subtotal"
).value =
subtotal.toFixed(2);

document.getElementById(
"igv"
).value =
igv.toFixed(2);

document.getElementById(
"total"
).value =
total.toFixed(2);

}

function guardarVenta(){

let ventas =
JSON.parse(
localStorage.getItem("ventas")
) || [];

let venta = {

numero:
numeroVenta.value,

fecha:
fechaVenta.value,

cliente:
clienteVenta.value,

detalle:
detalleVenta,

total:
total.value

};

ventas.push(venta);

localStorage.setItem(
"ventas",
JSON.stringify(ventas)
);

alert(
"Venta registrada correctamente"
);

}

function limpiarVenta(){

location.reload();

}