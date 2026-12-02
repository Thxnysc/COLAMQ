package edu.pe.uls.mq.productor;

import org.springframework.jms.core.JmsTemplate;
import org.springframework.stereotype.Service;

import edu.pe.uls.mq.config.JmsConfig;
import edu.pe.uls.mq.dto.SolicitudPrestamo;
import tools.jackson.databind.ObjectMapper;

/**
 * Productor: convierte la solicitud a JSON (String) y la envía a la cola MQ.
 */
@Service
public class PrestamoProductor {

	private final JmsTemplate jmsTemplate;

	public PrestamoProductor(JmsTemplate jmsTemplate) {
		this.jmsTemplate = jmsTemplate;
	}

	public String enviar(SolicitudPrestamo solicitud) {
		ObjectMapper om = new ObjectMapper();
		String json = om.writeValueAsString(solicitud);
		jmsTemplate.convertAndSend(JmsConfig.COLA_PRESTAMOS, json);
		System.out.println(">>> Mensaje enviado correctamente a MQ (" + JmsConfig.COLA_PRESTAMOS + "): " + json);
		return json;
	}
}
