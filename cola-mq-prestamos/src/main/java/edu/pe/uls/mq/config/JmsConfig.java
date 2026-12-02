package edu.pe.uls.mq.config;

/**
 * Constantes de mensajería. La conexión al broker Artemis se configura en application.properties.
 */
public final class JmsConfig {

	/** Cola donde se envían y reciben las solicitudes de préstamo. */
	public static final String COLA_PRESTAMOS = "cola.prestamos";

	private JmsConfig() {
	}
}
