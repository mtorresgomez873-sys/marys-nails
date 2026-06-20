function enviarWhatsApp(){

let nombre = document.getElementById("nombre").value;
let servicio = document.getElementById("servicio").value;
let fecha = document.getElementById("fecha").value;
let hora = document.getElementById("hora").value;

let mensaje =
`Hola Mary 😊

Mi nombre es ${nombre}

Quiero agendar:

💅 Servicio: ${servicio}

📅 Fecha: ${fecha}

⏰ Hora: ${hora}

¿Está disponible?`;

let numero = "529622043633";

let url =
`https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

window.open(url, "_blank");

}