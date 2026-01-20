const btnA1 = document.querySelector("#btnA1");
const btnA2 = document.querySelector("#btnA2");
const btnA3 = document.querySelector("#btnA3");
const btnA4 = document.querySelector("#btnA4");
const text1 = document.querySelector("#a1");
const text2 = document.querySelector("#a2");
const text3 = document.querySelector("#a3");
const text4 = document.querySelector("#a4");

btnA1.addEventListener("click", function(event) {
    let precio = 10;
    let cantidad = 50;
    text1.innerHTML = `<br>Precio: ${precio}<br>Cantidad: ${cantidad}<br>Total: ${precio * cantidad}<br>`;
    cantidad++;
    text1.innerHTML += `Total Nuevo: ${cantidad*precio}`;
});

btnA2.addEventListener("click", function(event) {
    let edad = 18;
    let carnet;
    let mayorEdad;
    if (edad >= 18) {
        carnet = true;
        mayorEdad = true;
        text2.innerHTML = `<br>Edad: ${edad}<br>¿Tienes carnet de conducir?: ${carnet}<br>¿Eres mayor de edad?: ${mayorEdad}<br>`
    }  else {
        carnet = false;
        mayorEdad = false;
        text2.innerHTML = `<br>Edad: ${edad}<br>¿Tienes carnet de conducir?: ${carnet}<br>¿Eres mayor de edad?: ${mayorEdad}<br>`
    }
});

btnA3.addEventListener("click", function(event) {
    let x = 5;
    let y = x++;
    text3.innerHTML = `<br>Valor x: ${x}<br>Valor y: ${y}<br>`;
    x = 5;
    y = ++x;
    text3.innerHTML += `<br>Valor x: ${x}<br>Valor y: ${y}<br>`;
    text3.innerHTML += `5+6*7: ${5+6*7}<br>`;
    text3.innerHTML += `(5+6)*7: ${(5+6)*7}`;
});

btnA4.addEventListener("click", function(event) {
    let cadena = "Cadena";
    let numero = 23;
    text4.innerHTML = `<br>Valor concatenado: ${cadena+numero}<br>Con typeof: ${typeof(cadena+numero)}`;
});