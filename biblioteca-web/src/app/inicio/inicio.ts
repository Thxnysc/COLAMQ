import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
})
export class Inicio {
  formularios = [
    { ruta: '/catalogo', titulo: 'Catálogo de libros', texto: 'Busque libros y vea qué ejemplares están disponibles.' },
    { ruta: '/clientes', titulo: 'Clientes', texto: 'Liste y registre estudiantes, docentes y externos.' },
    { ruta: '/devoluciones', titulo: 'Devoluciones', texto: 'Registre devoluciones de préstamos y calcule la multa.' },
  ];
}