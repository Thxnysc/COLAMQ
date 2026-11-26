import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
const API_URL = environment.apiUrl;
import { EjemplarDisponible, ResponseLibro } from '../../models/responses';

/** Llamadas al backend del caso de uso "Consultar catálogo". */
@Injectable({ providedIn: 'root' })
export class ServiceCatalogo {
  private http = inject(HttpClient);

  listarLibros(): Observable<ResponseLibro[]> {
    return this.http.get<ResponseLibro[]>(`${API_URL}/libros`);
  }

  buscarPorTitulo(titulo: string): Observable<ResponseLibro[]> {
    return this.http.get<ResponseLibro[]>(`${API_URL}/libro/titulo/${encodeURIComponent(titulo)}`);
  }

  ejemplaresDisponibles(idLibro: number): Observable<EjemplarDisponible[]> {
    return this.http.get<EjemplarDisponible[]>(`${API_URL}/prestamo/ejemplares-disponibles/${idLibro}`);
  }
}
