# Cola MQ – Solicitud de préstamo de libros (Spring Boot + ActiveMQ Artemis)

Envío y recepción de mensajes por una cola MQ (JMS) con Spring Boot 4.

**Tipo de mensaje:** Solicitud de préstamo de libros
- Datos: `solicitante`, `codigoLector`, `fechaSolicitud`
- Ítems (array): `titulo`, `autor`, `isbn`, `cantidad`

## Flujo
```
POST /api/prestamos -> PrestamoProductor (JmsTemplate) -> [cola biblioteca.prestamos] -> PrestamoConsumidor (@JmsListener)
```
El productor convierte la solicitud a JSON (String) con `ObjectMapper` y la envía con `JmsTemplate`;
el consumidor recibe el String y lo vuelve a convertir a `SolicitudPrestamo`.
El broker es el ActiveMQ Artemis del devcontainer (`tcp://localhost:61616`, admin/admin).

## Cómo ejecutar
(Dentro del devcontainer, con Artemis ya iniciado.) Crear la cola una vez:
```bash
~/artemis-broker/bin/artemis queue create --name cola.prestamos --address cola.prestamos --anycast --durable --preserve-on-no-consumers --user admin --password admin
~/artemis-broker/bin/artemis queue stat --user admin --password admin
```
Levantar la app:
```bash
./gradlew bootRun        # Windows: gradlew.bat bootRun
```
Luego abrir `prestamos.http` (extensión REST Client) y enviar la petición 1.
En la consola aparecen las líneas `>>> ENVIANDO` y `<<< RECIBIDO` con los datos e ítems.
La petición 2 muestra lo que llegó al consumidor.

## Prueba automática (requiere Artemis corriendo)
```bash
./gradlew test
```
