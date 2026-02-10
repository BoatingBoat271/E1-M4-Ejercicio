// Modelo de libro.
function Libro(titulo, autor, estado) {
  // Datos base.
  this.titulo = titulo;
  this.autor = autor;
  this.estado = estado;
}

// Muestra info en consola.
Libro.prototype.mostrarInfo = function () {
  console.log(
    'El libro "' + this.titulo + '" de ' + this.autor + ' se encuentra ' + this.estado + '.'
  );
};

// Lista de libros.
var inventario = [];
// Control del bucle.
var continuar = true;

// Carga interactiva.
while (continuar) {
  // Pido datos.
  var titulo = prompt("Ingrese el titulo del libro:");
  var autor = prompt("Ingrese el autor del libro:");
  var estado = prompt("Ingrese el estado del libro (Disponible/Prestado):");

  // Valido datos.
  if (titulo && autor && estado) {
    // Creo y guardo.
    var nuevoLibro = new Libro(titulo, autor, estado);
    inventario.push(nuevoLibro);
  } else {
    alert("Datos incompletos. El libro no se agrego.");
  }

  // Confirmo si sigue.
  continuar = confirm("Desea agregar otro libro?");
}

// Muestro inventario.
console.log("--- Inventario de la Biblioteca ---");
for (var i = 0; i < inventario.length; i += 1) {
  // Imprimo cada libro.
  inventario[i].mostrarInfo();
}
