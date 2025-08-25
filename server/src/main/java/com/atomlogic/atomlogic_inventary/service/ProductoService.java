package com.atomlogic.atomlogic_inventary.service;


import com.atomlogic.atomlogic_inventary.model.Producto;
import com.atomlogic.atomlogic_inventary.repository.ProductoRepository;

import java.util.List;

import org.springframework.stereotype.Service;


@Service
public class ProductoService {

    private final ProductoRepository repo;

    public ProductoService(ProductoRepository repo) {
        this.repo = repo;
    }

    public Producto crear(Producto p) {
        // Único por código
        if (p.getCodigo() != null && repo.existsByCodigo(p.getCodigo())) {
            throw new IllegalArgumentException("El código ya existe: " + p.getCodigo());
        }
        return repo.save(p);
    }

    public List<Producto> listar() {
        return repo.findAll();
    }

    public Producto obtener(Long id) {
        return repo.findById(id).orElse(null);
    }

    public Producto actualizar(Long id, Producto in) {
        return repo.findById(id).map(db -> {
            db.setArticulo(in.getArticulo());
            db.setCantidad(in.getCantidad());
            db.setPrecioUnitario(in.getPrecioUnitario());
            db.setCategoria(in.getCategoria());
            // El código normalmente no se cambia; si lo quisieras, valida unicidad aquí.
            return repo.save(db);
        }).orElse(null);
    }

    public void eliminar(Long id) {
        repo.deleteById(id);
    }
    
}
