package edu.pe.uls.mq.consumidor;

import java.util.Collections;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import org.springframework.jms.annotation.JmsListener;
import org.springframework.stereotype.Component;

import edu.pe.uls.mq.config.JmsConfig;
import edu.pe.uls.mq.dto.ItemPrestamo;
import edu.pe.uls.mq.dto.SolicitudPrestamo;
import tools.jackson.databind.ObjectMapper;

/**
 * Consumidor: escucha la cola MQ, recibe el JSON (String) y lo convierte a SolicitudPrestamo.
 */
@Component
public class PrestamoConsumidor {

	/** Mensajes recibidos (en memoria) para poder consultarlos desde la API. */
	private final List<SolicitudPrestamo> recibidos = new CopyOnWriteArrayList<>();

	@JmsListener(destination = JmsConfig.COLA_PRESTAMOS)
	public void recibirMensaje(String mensaje) {
		System.out.println("<<< Mensaje recibido: " + mensaje);
		ObjectMapper om = new ObjectMapper();
		SolicitudPrestamo solicitud = om.readValue(mensaje, SolicitudPrestamo.class);

		System.out.println("    Solicitante : " + solicitud.solicitante() + " (código " + solicitud.codigoLector() + ")");
		System.out.println("    Fecha       : " + solicitud.fechaSolicitud());
		int total = 0;
		for (ItemPrestamo item : solicitud.items()) {
			System.out.println("    - " + item.titulo() + " | " + item.autor()
					+ " | ISBN " + item.isbn() + " | cantidad " + item.cantidad());
			total += item.cantidad();
		}
		System.out.println("    Total de ejemplares solicitados: " + total);
		recibidos.add(solicitud);
	}

	public List<SolicitudPrestamo> getRecibidos() {
		return Collections.unmodifiableList(recibidos);
	}
}
