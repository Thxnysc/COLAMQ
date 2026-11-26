import { HttpErrorResponse } from '@angular/common/http';

/** Convierte un error HTTP en un texto para mostrar al usuario. */
export function mensajeError(err: HttpErrorResponse): string {
  if (err.status === 0) {
    return 'No se pudo conectar con el backend. ¿Está corriendo en ' + (err.url ?? 'el puerto 8080') + '?';
  }
  // ResponseStatusException → { status, error, message, path }
  // ProblemDetail (ManejadorExcepcionesConsultas) → { status, title, detail }
  const mensaje = err.error?.message ?? err.error?.detail ?? err.error?.error ?? err.message;
  return `Error ${err.status}: ${mensaje}`;
}
