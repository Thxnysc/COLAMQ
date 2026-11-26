// Interfaces con la misma forma que los records Response... del backend.

/** GET /libros, GET /libro/titulo/{titulo}  →  ResponseLibro.java */
export interface ResponseLibro {
  id: number;
  titulo: string;
  anioPublicacion: number;
  isbn: string;
  edicion: string;
  numeroPaginas: number;
  idioma: string;
  editorial: string;
  autores: string[];
  categorias: string[];
}

/** GET /prestamo/ejemplares-disponibles/{idPublicacion}  →  EjemplarDisponible.java */
export interface EjemplarDisponible {
  idEjemplar: number;
  codigoBarras: string;
  titulo: string;
  ubicacion: string;
  sala: string;
  estante: string;
  estadoFisico: string;
  nota: string | null;
}

/** GET /clientes, POST /cliente/nuevo  →  ResponseCliente.java */
export interface ResponseCliente {
  id: number;
  nombreCompleto: string;
  dni: string;
  email: string;
  tipoCliente: string;
}

/** GET /tipos-cliente  →  ResponseTipoCliente.java */
export interface ResponseTipoCliente {
  id: number;
  nombre: string;
}

/** GET /consultas/prestamos/vencidos  →  PrestamoVencido.java */
export interface PrestamoVencido {
  idPrestamo: number;
  cliente: string;
  dni: string;
  fechaLimite: string; // LocalDate llega como "2026-10-08"
  itemsPendientes: number;
}

/** GET /devolucion/prestamo/{idPrestamo}/pendientes  →  ResponseItemPorDevolver.java */
export interface ResponseItemPorDevolver {
  idEjemplar: number;
  codigoBarras: string;
  titulo: string;
  fechaLimite: string;
  diasRetraso: number;
  multaEstimada: number;
}

/** POST /devolucion/nuevo  →  ResponseDevolucion.java */
export interface ResponseDevolucion {
  idDevolucion: number;
  idPrestamo: number;
  totalMulta: number;
  items: { titulo: string; codigoBarras: string; diasRetraso: number; multa: number; danado: boolean }[];
}
