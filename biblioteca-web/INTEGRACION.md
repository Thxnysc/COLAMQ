# Integración frontend (Angular) ↔ backend (Spring Boot) ↔ BD (PostgreSQL en Neon)

## Cómo levantarlo

1. **Backend**: `cd biblioteca && ./gradlew bootRun` (puerto 8080).
2. **Frontend**: `cd biblioteca-web && npm install && ng serve` (puerto 4200).
3. En `src/app/api.config.ts` poner la URL del backend:
   - En la PC: `http://localhost:8080`
   - En Codespaces: la URL del puerto 8080 de la pestaña **PORTS** (sin `/` final) y poner la
     visibilidad del puerto 8080 en **Public** (clic derecho → Port Visibility → Public).
     Si queda privado, el navegador bloquea las llamadas.

## Flujo de una llamada

```
Componente (view / modal)
   │  this.service.metodo().subscribe({ next, error })
   ▼
Service (@Injectable)  ── HttpClient.get / post ──▶  Controller (@RestController)
                                                        │
                                                        ▼
                                                     Service (@Service) ──▶ Repository (JPA) ──▶ PostgreSQL
```

- `provideHttpClient()` en `app.config.ts` habilita `HttpClient`.
- Cada caso de uso tiene su service en el frontend (`service-catalogo.ts`, `service-clientes.ts`,
  `service-devolucion.ts`), igual que en el backend.
- `HttpClient` devuelve un `Observable`; la petición sale recién al hacer `subscribe()`.
  - `next`: llegó la respuesta (se guarda en una variable y Angular repinta la tabla).
  - `error`: el backend respondió 404/409/500 o no está levantado; se muestra con `mensajeError()`.
- Las interfaces de `models/responses.ts` tienen los mismos campos que los `record Response...` de Java.
- `CorsConfig.java` (backend) permite que la página en el puerto 4200 llame al puerto 8080.

## Las 3 pantallas

| Pantalla | Ruta | Llamadas al backend |
|---|---|---|
| Catálogo | `/catalogo` | `GET /libros` (al entrar), `GET /libro/titulo/{texto}` (buscar), `GET /prestamo/ejemplares-disponibles/{id}` (modal detalle) |
| Clientes | `/clientes` | `GET /clientes` (al entrar), `POST /cliente/nuevo` (modal registrar) |
| Devoluciones | `/devoluciones` | `GET /consultas/prestamos/vencidos` (al entrar), `GET /devolucion/prestamo/{id}/pendientes` (abrir modal), `POST /devolucion/nuevo` (confirmar) |

### Para la demo

- **Catálogo**: buscar "perros" o "soledad"; abrir "Ver detalle" para ver los ejemplares reales con su sala/estante.
- **Clientes**: registrar un cliente → aparece en la tabla (se volvió a pedir la lista a la BD).
  Registrar otro con el mismo DNI → el backend responde **409** y el modal muestra el mensaje.
- **Devoluciones**: "Devolver" en un préstamo vencido → el modal muestra días de retraso y multa
  (calculados por el backend con el parámetro MULTA_DIARIA). Al confirmar, el préstamo deja de
  aparecer como vencido (o baja su número de pendientes) y los ejemplares vuelven a estar disponibles
  en el catálogo. Buscar un préstamo que no existe (ej. 9999) → **404**.

## Cambios en el backend

- `ControllerLibro` / `ServiceLibro`: nuevo `GET /libros` (lista todos los libros).
- `application.properties`: `server.error.include-message=always`, para que el mensaje de las
  `ResponseStatusException` (ej. "Ya existe un cliente con el DNI…") llegue al frontend.
