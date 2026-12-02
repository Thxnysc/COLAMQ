package edu.pe.uls.mq.web;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import edu.pe.uls.mq.config.JmsConfig;
import edu.pe.uls.mq.consumidor.PrestamoConsumidor;
import edu.pe.uls.mq.dto.SolicitudPrestamo;
import edu.pe.uls.mq.productor.PrestamoProductor;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/prestamos")
public class PrestamoController {

	private final PrestamoProductor productor;
	private final PrestamoConsumidor consumidor;

	public PrestamoController(PrestamoProductor productor, PrestamoConsumidor consumidor) {
		this.productor = productor;
		this.consumidor = consumidor;
	}

	/** Envía la solicitud a la cola MQ. */
	@PostMapping
	@ResponseStatus(HttpStatus.ACCEPTED)
	public Map<String, Object> enviar(@Valid @RequestBody SolicitudPrestamo solicitud) {
		String json = productor.enviar(solicitud);
		return Map.of(
				"estado", "ENVIADO",
				"cola", JmsConfig.COLA_PRESTAMOS,
				"mensaje", json);
	}

	/** Lista las solicitudes que el consumidor ya recibió de la cola. */
	@GetMapping("/recibidos")
	public List<SolicitudPrestamo> recibidos() {
		return consumidor.getRecibidos();
	}
}
