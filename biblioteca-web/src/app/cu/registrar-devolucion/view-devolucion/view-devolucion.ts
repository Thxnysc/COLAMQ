import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { PrestamoVencido, ResponseDevolucion, ResponseItemPorDevolver } from '../../../models/responses';
import { mensajeError } from '../../../shared/mensaje-error';
import { ServiceDevolucion } from '../service-devolucion';
import { ModalDevolucion } from '../modal-devolucion/modal-devolucion';

@Component({
  selector: 'app-view-devolucion',
  imports: [FormsModule, DatePipe, DecimalPipe, ModalDevolucion],
  templateUrl: './view-devolucion.html',
})
export class ViewDevolucion implements OnInit {
  private serviceDevolucion = inject(ServiceDevolucion);

  vencidos: PrestamoVencido[] = [];
  cargando = false;
  error = '';

  idPrestamoBuscado: number | null = null;

  /** Resultado de la última devolución registrada. */
  resultado: ResponseDevolucion | null = null;

  mostrarModal = false;
  idPrestamoSeleccionado = 0;
  itemsPendientes: ResponseItemPorDevolver[] = [];

  ngOnInit() {
    this.cargarVencidos();
  }

  cargarVencidos() {
    this.cargando = true;
    this.serviceDevolucion.prestamosVencidos().subscribe({
      next: (data) => {
        this.vencidos = data;
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        this.error = mensajeError(err);
        this.cargando = false;
      },
    });
  }

  buscarPrestamo() {
    if (this.idPrestamoBuscado) this.abrirDevolucion(this.idPrestamoBuscado);
  }

  /** Paso 1: pide al backend los ejemplares que faltan devolver y abre el modal. */
  abrirDevolucion(idPrestamo: number) {
    this.error = '';
    this.resultado = null;
    this.serviceDevolucion.itemsPendientes(idPrestamo).subscribe({
      next: (items) => {
        if (items.length === 0) {
          this.error = `El préstamo N.° ${idPrestamo} no tiene ejemplares pendientes de devolución.`;
          return;
        }
        this.idPrestamoSeleccionado = idPrestamo;
        this.itemsPendientes = items;
        this.mostrarModal = true;
      },
      error: (err: HttpErrorResponse) => (this.error = mensajeError(err)), // ej. 404 si no existe
    });
  }

  /** Paso 2 terminado en el modal: el backend registró la devolución. */
  devolucionRegistrada(resp: ResponseDevolucion) {
    this.resultado = resp;
    this.cerrarModal();
    this.cargarVencidos();
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.itemsPendientes = [];
  }
}
