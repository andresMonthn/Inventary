import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Producto, ProductoService } from '../../services/producto.service';



@Component({
  selector: 'app-nuevo-producto',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './nuevo-producto.html',
  styleUrl: './nuevo-producto.css',
})

export class NuevoProducto implements OnInit {
  formulario!: FormGroup;

    constructor(
    private fb: FormBuilder,
    private productoService: ProductoService
  ) {}


  ngOnInit(): void {
    this.formulario = this.fb.group({
      articulo: ['', Validators.required],
      cantidad: [0, [Validators.required, Validators.min(1)]],
      codigo: [{ value: this.generarCodigo(), disabled: true }],
      precioUnitario: [0, [Validators.required, Validators.min(0.01)]],
      categoria: ['', Validators.required],
    });
  }
    // const codigoGenerado = 'PROD-' + Math.floor(Math.random() * 100000);
    // this.formulario.patchValue({ codigo: codigoGenerado });

  //crea la logica aqui para despues ser implementada al inyectar los datos
    generarCodigo(): string {
      return 'PROD-' + Math.floor(Math.random() * 100000);
    }
  

  onSubmit() {
    if (this.formulario.valid) {

      const producto: Producto = { ...this.formulario.getRawValue(), };
      
      this.productoService.crearProducto(producto).subscribe({
        next: (res: Producto) => {
          console.log('Producto guardado en el Backend: ', res)
          alert('✅ Producto registrado correctamente');
        },
        error: (err: any) => {
          console.error('Error al guardar producto:', err);
          alert('❌ Hubo un error al registrar el producto');
        }
      });
    }
  }
}
