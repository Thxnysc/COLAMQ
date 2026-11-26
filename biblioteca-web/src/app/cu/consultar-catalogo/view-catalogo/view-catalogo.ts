import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ResponseLibro } from '../../../models/responses';
import { mensajeError } from '../../../shared/mensaje-error';
import { ServiceCatalogo } from '../service-catalogo';
import { ModalDetalleLibro } from '../modal-detalle-libro/modal-detalle-libro';

@Component({
  selector: 'app-view-catalogo',
  imports: [FormsModule, ModalDetalleLibro],
  templateUrl: './view-catalogo.html',
})
export class ViewCatalogo implements OnInit {
  private serviceCatalogo = inject(ServiceCatalogo);

  libros: ResponseLibro[] = [];
  textoBusqueda = '';
  cargando = false;
  error = '';

  mostrarModal = false;
  libroSeleccionado: ResponseLibro | null = null;

  /** Al entrar a la página se cargan todos los libros desde la base de datos. */
  ngOnInit() {
    this.cargarLibros();
  }

  cargarLibros() {
    this.cargando = true;
    this.error = '';
    this.serviceCatalogo.listarLibros().subscribe({
      next: (data) => {
        this.libros = data;
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        this.error = mensajeError(err);
        this.cargando = false;
      },
    });
  }

  buscar() {
    const texto = this.textoBusqueda.trim();
    if (!texto) {
      this.cargarLibros();
      return;
    }
    this.cargando = true;
    this.error = '';
    this.serviceCatalogo.buscarPorTitulo(texto).subscribe({
      next: (data) => {
        this.libros = data;
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        this.error = mensajeError(err);
        this.cargando = false;
      },
    });
  }

  limpiar() {
    this.textoBusqueda = '';
    this.cargarLibros();
  }

  verDetalle(libro: ResponseLibro) {
    this.libroSeleccionado = libro;
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.libroSeleccionado = null;
  }
}
