import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
const API_URL = environment.apiUrl;
import { RequestCliente } from '../../models/requests';
import { ResponseCliente, ResponseTipoCliente } from '../../models/responses';

/** Llamadas al backend del caso de uso "Administrar clientes". */
@Injectable({ providedIn: 'root' })
export class ServiceClientes {
  private http = inject(HttpClient);

  listarClientes(): Observable<ResponseCliente[]> {
    return this.http.get<ResponseCliente[]>(`${API_URL}/clientes`);
  }

  listarTiposCliente(): Observable<ResponseTipoCliente[]> {
    return this.http.get<ResponseTipoCliente[]>(`${API_URL}/tipos-cliente`);
  }

  registrarCliente(request: RequestCliente): Observable<ResponseCliente> {
    return this.http.post<ResponseCliente>(`${API_URL}/cliente/nuevo`, request);
  }
}
