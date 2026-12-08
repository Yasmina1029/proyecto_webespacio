
// Este código cambia la imagen de física estelar al pasar por encima de ella con el ratón.

const imagen = document.getElementById('imagen'); /* Encuentra la imagen mediante su id y la asigna a la constante imagen. */

imagen.addEventListener('mouseover', function() {
    imagen.src = 'estilos/ciclo estelar.jfif'; // Cambia a la imagen indicada.
});

imagen.addEventListener('mouseout', function() {
    imagen.src = 'estilos/IMAGEN FÍSICA ESTELAR.jfif'; // Vuelve a la imagen original.
});
