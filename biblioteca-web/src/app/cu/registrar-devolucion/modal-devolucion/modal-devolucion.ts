import { Component, HostListener, OnInit, inject, input, output } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { RequestDevolucion } from '../../../models/requests';
import { ResponseDevolucion, ResponseItemPorDevolver } from '../../../models/responses';
import { mensajeError } from '../../../shared/mensaje-error';
import { ServiceDevolucion } from '../service-devolucion';

/** Una fila del modal: el ejemplar pendiente y lo que marca el bibliotecario. */
interface FilaDevolucion {
  item: ResponseItemPorDevolver;
  devolver: boolean;
  danado: boolean;
}

/** Modal que muestra los ejemplares pendientes y envía la devolución al backend. */
@Component({
  selector: 'app-modal-devolucion',
  imports: [FormsModule, DatePipe, DecimalPipe],
  templateUrl: './modal-devolucion.html',
})
export class ModalDevolucion implements OnInit {
  private serviceDevolucion = inject(ServiceDevolucion);

  idPrestamo = input.required<number>();
  items = input.required<ResponseItemPorDevolver[]>();

  registrada = output<ResponseDevolucion>();
  cerrar = output<void>();

  filas: FilaDevolucion[] = [];
  guardando = false;
  error = '';

  ngOnInit() {
    // por defecto se marcan todos los ejemplares para devolver, ninguno dañado
    this.filas = this.items().map((item) => ({ item, devolver: true, danado: false }));
  }

  cantidadSeleccionada(): number {
    return this.filas.filter((f) => f.devolver).length;
  }

  /** Multa estimada (la calculó el backend) de los ejemplares marcados. */
  multaTotal(): number {
    return this.filas.filter((f) => f.devolver).reduce((suma, f) => suma + f.item.multaEstimada, 0);
  }

  confirmar() {
    const request: RequestDevolucion = {
      idPrestamo: this.idPrestamo(),
      items: this.filas
        .filter((f) => f.devolver)
        .map((f) => ({ idEjemplar: f.item.idEjemplar, danado: f.danado })),
    };
    this.guardando = true;
    this.error = '';
    this.serviceDevolucion.registrarDevolucion(request).subscribe({
      next: (resp) => {
        this.guardando = false;
        this.registrada.emit(resp);
      },
      error: (err: HttpErrorResponse) => {
        this.error = mensajeError(err);
        this.guardando = false;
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
