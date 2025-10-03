function mostrarSeccion(id) {
  const secciones = document.querySelectorAll('section');
  secciones.forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Simulación pagos
function pagar(metodo) {
  alert("Redirigiendo a " + metodo + " para completar el pago...");
}

// Galería con carrusel
const imagenes = [
  "tu_imagen.jpg", // la que subiste
  "https://upload.wikimedia.org/wikipedia/commons/8/89/Camp_Nou_panorama.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/f/fd/Robert_Lewandowski_Barcelona_2022.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/9/9a/Pedri_FC_Barcelona.jpg"
];
let indice = 0;

function mostrarImagen() {
  document.getElementById("imagen-galeria").src = imagenes[indice];
}
function siguienteImagen() {
  indice = (indice + 1) % imagenes.length;
  mostrarImagen();
}
function anteriorImagen() {
  indice = (indice - 1 + imagenes.length) % imagenes.length;
  mostrarImagen();
}
