//Calcular el total de una compra con descuento del 20%, el precio de los productos es: 20, 30, 40, 50, 60.

let producto1= 20;
let producto2= 30;
let producto3= 40;
let producto4= 50;
let producto5= 60;

let total= producto1+producto2+producto3+producto4+producto5;

let totalConDescuento= total*0.8;

console.log(totalConDescuento);

//Un docente desea obtener el valor aproximado de un estudiante acercando, la nota obtenida fue de 82.6. 

let nota = 82.6;
let notaAprox = Math.round(nota);
console.log(notaAprox); 

// Una tienda desea colocar etiquetas de precio a sus productos y desea mostrar solo 2 decimales, por ejemplo 25.45678. ¿Cuál sería el método por utilizar?

let precio = 25.45678;
let precioEtiqueta = precio.toFixed(2);
console.log(precioEtiqueta); 

//Un sistema recibe la edad y la estatura de un usuario como texto, por ejemplo "20" y "1.73", y necesita convertirlas a números para realizar operaciones matemáticas. 

let edadTexto = "20";
let estaturaTexto = "1.73";

let edad = parseInt(edadTexto);  
let estatura = parseFloat(estaturaTexto);

console.log(edad);     
console.log(estatura); 

//Una aplicación de compras requiere validar si la cantidad ingresada por el cliente es un número entero. Los datos ingresados son: 5 y 5.2. 

let cantidad1 = 5;
let cantidad2 = 5.2;

console.log(Number.isInteger(cantidad1)); 
console.log(Number.isInteger(cantidad2)); 

//Un programa de sorteos necesita generar un número aleatorio entre 0 y 29 para asignar un premio.

let premio = Math.floor(Math.random() * 30);
console.log(premio);

//Un arquitecto necesita calcular la hipotenusa de un triángulo rectángulo con catetos de 3 y 4 metros. 

let cateto1 = 3;
let cateto2 = 4;

let hipotenusa = Math.hypot(cateto1, cateto2);
console.log(hipotenusa); 

//Un sistema bancario recibe saldos negativos y debe convertirlos en valores positivos para mostrar al usuario. El saldo recibido es: -200. 

let saldoRecibido= -200;

let saldoPositivo=Math.abs(saldoRecibido);
console.log(saldoPositivo);

//Una tienda de electrodomésticos necesita encontrar el precio más barato y el más caro de su lista de precios: [3, 5, 5, 1, 12, -3]. 

let precios=  [3,5,5,5,1,12,-3];

let precioBajo=Math.min(...precios);
console.log("El precio mas bajo es :", precioBajo);

let precioAlto= Math.max(...precios);
console.log("El precio mas alto es :", precioAlto);

//Un videojuego necesita aumentar el puntaje de un jugador que inicia con 5 puntos en 2 unidades y reducir el puntaje de otro jugador que inicia con 10 puntos en 3 unidades. 


let jugador1 = 5;
let jugador2 = 10;

jugador1 = jugador1 + 2; 
jugador2 = jugador2 - 3; 

console.log("Puntaje Jugador 1: " + jugador1); 
console.log("Puntaje Jugador 2: " + jugador2); 

//Un sistema de cálculo debe realizar divisiones seguras, evitando divisiones entre cero o con valores no numéricos. Los datos de prueba son: (10, 2), (10, 0) y (10, "abc"). 

// Primera prueba
let resultado1 = 10 / 2;
console.log(resultado1); 

// Segunda prueba
let resultado2 = 10 / 0;
console.log(resultado2); 

// Tercera prueba
let resultado3 = 10 / "abc";
console.log(resultado3); 

//Un sistema de facturación debe generar un reporte mostrando el total a pagar con dos decimales y también el valor sin redondear. El monto original es: 1234.567. 

let monto = 1234.567;

let totalConDecimales = monto.toFixed(2);

let totalSinRedondear = monto;

console.log("Total con dos decimales: " + totalConDecimales); 
console.log("Total sin redondear: " + totalSinRedondear);      
