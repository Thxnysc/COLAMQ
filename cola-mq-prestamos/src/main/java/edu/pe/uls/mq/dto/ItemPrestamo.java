package edu.pe.uls.mq.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

/**
 * Ítem de la solicitud: un libro que el lector quiere llevarse.
 */
public record ItemPrestamo(
		@NotBlank String titulo,
		@NotBlank String autor,
		@NotBlank String isbn,
		@Min(1) int cantidad) {
}
