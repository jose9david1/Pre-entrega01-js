alert("Bienvenido!");

//Captura de datos

let nombre = prompt ("Por favor, Ingrese Su nombre");

let Apellido = prompt ("Ahora, Ingrese su apellido");

//concatenacion de string
alert("Su nombre es"+" " + nombre +" "+ Apellido);

let edad = Number(prompt ("Cual es su edad"));

alert("Usted tiene"+" "+ edad +" años");


//Suma de numeros y cambio de valor
let vaso1 = parseInt(prompt ("¿Cuantos, vasos de agua tomó ayer?"));
let vaso2 = parseInt(prompt ("¿Cuantos, vasos de agua tomó hoy?"));


alert("Usted tomo " + ( vaso1 + vaso2 ) + " vasos de agua entre ayer y hoy");