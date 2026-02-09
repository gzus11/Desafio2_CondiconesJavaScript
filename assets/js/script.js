// --- PROBLEMA 1: El borde rojo ---
const imagen = document.querySelector("#imagen1");

imagen.addEventListener("click", () => {
    // Si NO tiene el borde
    if (imagen.style.border === "0px solid red" || imagen.style.border === "") {
        imagen.style.border = "2px solid red";
    } 
    // Si YA tiene el borde, lo quitamos 
    else {
        imagen.style.border = "0px solid red";
    }
});

// --- PROBLEMA 2: Sumar stickers ---
const btnStickers = document.querySelector("#boton-stickers");

btnStickers.addEventListener("click", () => {
    // Obtenemos los 3 valores y los sumamos 
    const s1 = Number(document.querySelector("#cantidad1").value);
    const s2 = Number(document.querySelector("#cantidad2").value);
    const s3 = Number(document.querySelector("#cantidad3").value);
    const total = s1 + s2 + s3;

    const texto = document.querySelector("#resultado-stickers");

    // Si la suma es 10 o menos
    if (total <= 10) {
        texto.innerHTML = "Llevas " + total + " stickers";
    } 
    // Si es más de 10
    else {
        texto.innerHTML = "Llevas demasiados stickers";
    }
});

// --- PROBLEMA 3: Password ---
const btnPass = document.querySelector("#boton-password");

btnPass.addEventListener("click", () => {
    // Juntamos los 3 números en uno solo 
    const p1 = document.querySelector("#digito1").value;
    const p2 = document.querySelector("#digito2").value;
    const p3 = document.querySelector("#digito3").value;
    const clave = p1 + p2 + p3;

    const respuesta = document.querySelector("#resultado-password");

    // Primera clave correcta 
    if (clave === "911") {
        respuesta.innerHTML = "password 1 correcto";
    } 
    // Segunda clave correcta 
    else if (clave === "714") {
        respuesta.innerHTML = "password 2 es correcto";
    } 
    // Cualquier otra cosa 
    else {
        respuesta.innerHTML = "password incorrecto";
    }
});