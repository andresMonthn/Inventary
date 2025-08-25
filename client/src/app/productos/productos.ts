import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-productos',
  imports: [CommonModule],

  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent implements OnInit, OnDestroy {
  productosOriginal = [
    {
      nombre: 'Laptop HP',
      cantidad: 10,
      codigo: 'HP12345',
      precio: 12500.50,
      imagen: 'https://m.media-amazon.com/images/I/513wQmRR+QL.jpg',
      categoria: 'laptops'
    },
    {
      nombre: 'Mouse Logitech',
      cantidad: 25,
      codigo: 'LOGMOU987',
      precio: 350.99,
      imagen: 'https://resources.claroshop.com/medios-plazavip/t1/17137533681png',
      categoria: 'accesorios'
    },
    {
      nombre: 'Teclado Mecánico',
      cantidad: 15,
      codigo: 'TEC4567',
      precio: 850,
      imagen: 'https://m.media-amazon.com/images/I/61Ra9CDBPHL.jpg',
      categoria: 'accesorios'
    },
    {
      nombre: 'silla gamer',
      cantidad: 45,
      codigo: 'SSD45SDS',
      precio: 1500,
      imagen: 'https://m.media-amazon.com/images/I/71Z03VRBWlL.jpg',
      categoria: 'muebles'
    }
  ];

  productos = [...this.productosOriginal];

  categorias = ['todos', 'laptops', 'accesorios', 'muebles', 'audio', 'monitores'];
  categoriaSeleccionada: string = 'todos';

  private routeSubscription: Subscription | undefined;

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.routeSubscription = this.route.queryParams.subscribe(params => {
      const searchTerm = params['search'];
      if (searchTerm) {
        this.productos = this.productosOriginal.filter(p =>
          p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.codigo.toLowerCase().includes(searchTerm.toLowerCase())
        );
      } else {
        this.productos = [...this.productosOriginal];
      }
    });
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
  }

  filtrarPorCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
    if (this.categoriaSeleccionada === 'todos') {
      this.productos = [...this.productosOriginal];
    } else {
      this.productos = this.productosOriginal.filter(p => p.categoria === this.categoriaSeleccionada);
    }
  }
}
  
