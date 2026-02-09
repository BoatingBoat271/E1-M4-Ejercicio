// Modelo de libro.
class Libro {
  // Datos base.
  constructor(titulo, autor, estado) {
    this.titulo = titulo;
    this.autor = autor;
    this.estado = estado;
  }

  // Muestra info en consola.
  mostrarInfo() {
    console.log(
      `El libro "${this.titulo}" de ${this.autor} se encuentra ${this.estado}.`
    );
  }
}

// Lista de libros.
const inventario = [];
// Control del bucle.
let continuar = true;

// Carga interactiva.
while (continuar) {
  // Pido datos.
  const titulo = prompt("Ingrese el titulo del libro:");
  const autor = prompt("Ingrese el autor del libro:");
  const estado = prompt("Ingrese el estado del libro (Disponible/Prestado):");

  // Valido datos.
  if (titulo && autor && estado) {
    // Creo y guardo.
    const nuevoLibro = new Libro(titulo, autor, estado);
    inventario.push(nuevoLibro);
  } else {
    alert("Datos incompletos. El libro no se agrego.");
  }

  // Confirmo si sigue.
  continuar = confirm("Desea agregar otro libro?");
}

// Muestro inventario.
console.log("--- Inventario de la Biblioteca ---");
for (const libro of inventario) {
  // Imprimo cada libro.
  libro.mostrarInfo();
}
