package edu.pe.uls.mq.dto;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

/**
 * Mensaje que viaja por la cola MQ: una solicitud de préstamo de libros.
 * Datos de cabecera: solicitante, codigoLector, fechaSolicitud.
 * Listado de ítems: cada uno con titulo, autor, isbn y cantidad.
 */
public record SolicitudPrestamo(
		@NotBlank String solicitante,
		@NotBlank String codigoLector,
		@NotNull LocalDate fechaSolicitud,
		@NotEmpty List<@Valid ItemPrestamo> items) {
}
