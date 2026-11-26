import { Component, HostListener, OnInit, inject, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { RequestCliente } from '../../../models/requests';
import { ResponseCliente, ResponseTipoCliente } from '../../../models/responses';
import { ErroresCampo } from '../../../shared/errores-campo/errores-campo';
import { mensajeError } from '../../../shared/mensaje-error';
import { ServiceClientes } from '../service-clientes';

/** Modal con formulario que envía el cliente al backend (POST /cliente/nuevo). */
@Component({
  selector: 'app-modal-registrar-cliente',
  imports: [FormsModule, ErroresCampo],
  templateUrl: './modal-registrar-cliente.html',
})
export class ModalRegistrarCliente implements OnInit {
  private serviceClientes = inject(ServiceClientes);

  /** Avisa al padre que el cliente se guardó en la BD. */
  registrado = output<ResponseCliente>();
  cerrar = output<void>();

  /** Se llenan desde la BD (GET /tipos-cliente) al abrir el modal. */
  tiposCliente: ResponseTipoCliente[] = [];
  guardando = false;
  error = '';

  ngOnInit() {
    this.serviceClientes.listarTiposCliente().subscribe({
      next: (data) => (this.tiposCliente = data),
      error: (err: HttpErrorResponse) => (this.error = mensajeError(err)),
    });
  }

  onGuardar(form: NgForm) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    const v = form.value;
    const request: RequestCliente = {
      nombreCompleto: v.nombreCompleto.trim(),
      dni: v.dni,
      email: v.email.trim().toLowerCase(),
      idTipoCliente: v.idTipoCliente,
    };
    this.guardando = true;
    this.error = '';
    this.serviceClientes.registrarCliente(request).subscribe({
      next: (cliente) => {
        this.guardando = false;
        this.registrado.emit(cliente);
      },
      error: (err: HttpErrorResponse) => {
        // ej. 409 si el DNI ya existe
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
