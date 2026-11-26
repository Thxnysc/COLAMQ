import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
const API_URL = environment.apiUrl;
import { RequestDevolucion } from '../../models/requests';
import { PrestamoVencido, ResponseDevolucion, ResponseItemPorDevolver } from '../../models/responses';

/** Llamadas al backend del caso de uso "Registrar devolución". */
@Injectable({ providedIn: 'root' })
export class ServiceDevolucion {
  private http = inject(HttpClient);

  prestamosVencidos(): Observable<PrestamoVencido[]> {
    return this.http.get<PrestamoVencido[]>(`${API_URL}/consultas/prestamos/vencidos`);
  }

  itemsPendientes(idPrestamo: number): Observable<ResponseItemPorDevolver[]> {
    return this.http.get<ResponseItemPorDevolver[]>(`${API_URL}/devolucion/prestamo/${idPrestamo}/pendientes`);
  }

  registrarDevolucion(request: RequestDevolucion): Observable<ResponseDevolucion> {
    return this.http.post<ResponseDevolucion>(`${API_URL}/devolucion/nuevo`, request);
  }
}
