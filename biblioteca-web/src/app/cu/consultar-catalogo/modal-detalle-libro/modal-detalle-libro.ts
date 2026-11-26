import { Component, HostListener, OnInit, inject, input, output } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { EjemplarDisponible, ResponseLibro } from '../../../models/responses';
import { mensajeError } from '../../../shared/mensaje-error';
import { ServiceCatalogo } from '../service-catalogo';

/** Modal con la ficha del libro; al abrirse pide al backend sus ejemplares disponibles. */
@Component({
  selector: 'app-modal-detalle-libro',
  templateUrl: './modal-detalle-libro.html',
})
export class ModalDetalleLibro implements OnInit {
  private serviceCatalogo = inject(ServiceCatalogo);

  libro = input.required<ResponseLibro>();
  cerrar = output<void>();

  ejemplares: EjemplarDisponible[] = [];
  cargando = true;
  error = '';

  ngOnInit() {
    this.serviceCatalogo.ejemplaresDisponibles(this.libro().id).subscribe({
      next: (data) => {
        this.ejemplares = data;
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        this.error = mensajeError(err);
        this.cargando = false;
      },
    });
  }

  @HostListener('document:keydown.escape')
  alPresionarEscape() {
    this.cerrar.emit();
  }

  clicFondo(evento: MouseEvent) {
    if (evento.target === evento.currentTarget) this.cerrar.emit();
  }
}
