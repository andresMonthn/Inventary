package com.atomlogic.atomlogic_inventary.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.concurrent.ThreadLocalRandom;

@Entity
@Table(name = "productos", uniqueConstraints = {
        @UniqueConstraint(name = "uk_productos_codigo", columnNames = "codigo")
})
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El artículo es obligatorio")
    private String articulo;

    @Min(value = 1, message = "La cantidad mínima es 1")
    private int cantidad;

    @Column(nullable = false, unique = true)
    private String codigo;

    @DecimalMin(value = "0.01", message = "El precio mínimo es 0.01")
    @Digits(integer = 10, fraction = 2, message = "Formato de precio inválido")
    private BigDecimal precioUnitario;

    @NotBlank(message = "La categoría es obligatoria")
    private String categoria;

    @PrePersist
    public void prePersist() {
        // Si no viene código desde el front, lo generamos en el servidor
        if (this.codigo == null || this.codigo.isBlank()) {
            this.codigo = "PROD-" + ThreadLocalRandom.current().nextInt(100000);
        }
    }

    // Getters y setters
    public Long getId() { return id; }
    public String getArticulo() { return articulo; }
    public void setArticulo(String articulo) { this.articulo = articulo; }
    public int getCantidad() { return cantidad; }
    public void setCantidad(int cantidad) { this.cantidad = cantidad; }
    public String getCodigo() { return codigo; }
    public void setCodigo(String codigo) { this.codigo = codigo; }
    public BigDecimal getPrecioUnitario() { return precioUnitario; }
    public void setPrecioUnitario(BigDecimal precioUnitario) { this.precioUnitario = precioUnitario; }
    public String getCategoria() { return categoria; }
    public void setCategoria(String categoria) { this.categoria = categoria; }
}