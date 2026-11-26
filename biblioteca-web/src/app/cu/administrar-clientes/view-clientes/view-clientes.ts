import { Component, OnInit, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ResponseCliente } from '../../../models/responses';
import { mensajeError } from '../../../shared/mensaje-error';
import { ServiceClientes } from '../service-clientes';
import { ModalRegistrarCliente } from '../modal-registrar-cliente/modal-registrar-cliente';

@Component({
  selector: 'app-view-clientes',
  imports: [ModalRegistrarCliente],
  templateUrl: './view-clientes.html',
})
export class ViewClientes implements OnInit {
  private serviceClientes = inject(ServiceClientes);

  clientes: ResponseCliente[] = [];
  cargando = false;
  error = '';
  mensaje = '';

  mostrarModal = false;

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.cargando = true;
    this.error = '';
    this.serviceClientes.listarClientes().subscribe({
      next: (data) => {
        this.clientes = data;
        this.cargando = false;
      },
      error: (err: HttpErrorResponse) => {
        this.error = mensajeError(err);
        this.cargando = false;
      },
    });
  }

  abrirModal() {
    this.mensaje = '';
    this.mostrarModal = true;
  }

  /** El modal avisa que el backend guardó al cliente: se recarga la lista desde la BD. */
  clienteRegistrado(cliente: ResponseCliente) {
    this.mensaje = `Cliente ${cliente.nombreCompleto} registrado con el código ${cliente.id}.`;
    this.mostrarModal = false;
    this.cargarClientes();
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}
