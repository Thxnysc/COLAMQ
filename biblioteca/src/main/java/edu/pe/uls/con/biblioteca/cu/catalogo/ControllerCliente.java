package edu.pe.uls.con.biblioteca.cu.catalogo;

import edu.pe.uls.con.biblioteca.dominio.entity.*;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
public class ControllerCliente {
    ServiceCliente serviceCliente;
    MapperCliente mapperCliente;

    public ControllerCliente(ServiceCliente serviceCliente, MapperCliente mapperCliente) {
        this.serviceCliente = serviceCliente;
        this.mapperCliente = mapperCliente;
    }

    @GetMapping("/clientes")
    public List<ResponseCliente> listarClientes() {
        return serviceCliente.listarClientes().stream()
                .map(mapperCliente::toResponse)
                .toList();
    }
    
    @GetMapping("/tipos-cliente")
    public List<ResponseTipoCliente> listarTiposCliente() {
        return serviceCliente.listarTiposCliente().stream()
                .map(t -> new ResponseTipoCliente(t.getId(), t.getNombre()))
                .toList();
    }

    @PostMapping("/cliente/nuevo")
    public ResponseCliente guardarCliente(@RequestBody RequestCliente nuevo) {
        Cliente cliente = mapperCliente.toCliente(nuevo);
        cliente = serviceCliente.registrarCliente(cliente, nuevo.idTipoCliente());
        return mapperCliente.toResponse(cliente);
    }

    @GetMapping("/cliente/{id}")
    public ResponseCliente consultarCliente(@PathVariable(name = "id") int id) {
        return mapperCliente.toResponse(serviceCliente.consultarCliente(id));
    }

    @GetMapping("/cliente/email/{email}")
    public ResponseCliente consultarClientePorEmail(@PathVariable(name = "email") String email) {
        return mapperCliente.toResponse(serviceCliente.consultarPorEmail(email));
    }
}
