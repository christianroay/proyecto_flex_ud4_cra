let botonMenu = document.querySelector(".boton-menu");
let menu = document.querySelector(".menu");

botonMenu.addEventListener("click", mostrarMenu);

function mostrarMenu() {
  menu.classList.toggle("activo");
}