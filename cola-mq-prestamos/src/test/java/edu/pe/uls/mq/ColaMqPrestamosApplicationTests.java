package edu.pe.uls.mq;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDate;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import edu.pe.uls.mq.consumidor.PrestamoConsumidor;
import edu.pe.uls.mq.dto.ItemPrestamo;
import edu.pe.uls.mq.dto.SolicitudPrestamo;
import edu.pe.uls.mq.productor.PrestamoProductor;

@SpringBootTest
class ColaMqPrestamosApplicationTests {

	@Autowired
	private PrestamoProductor productor;

	@Autowired
	private PrestamoConsumidor consumidor;

	@Test
	void enviaYRecibeSolicitudPorLaCola() throws InterruptedException {
		SolicitudPrestamo solicitud = new SolicitudPrestamo(
				"Anthony Cervantes", "LECT-001", LocalDate.of(2026, 12, 2),
				List.of(
						new ItemPrestamo("Clean Code", "Robert C. Martin", "9780132350884", 1),
						new ItemPrestamo("Refactoring", "Martin Fowler", "9780134757599", 2)));

		productor.enviar(solicitud);

		// Espera hasta 5 s a que el @JmsListener reciba el mensaje
		for (int i = 0; i < 50 && consumidor.getRecibidos().isEmpty(); i++) {
			Thread.sleep(100);
		}

		assertTrue(!consumidor.getRecibidos().isEmpty(), "No llegó ningún mensaje a la cola");
		SolicitudPrestamo recibida = consumidor.getRecibidos().get(0);
		assertEquals(solicitud, recibida);
		assertEquals(2, recibida.items().size());
	}
}
