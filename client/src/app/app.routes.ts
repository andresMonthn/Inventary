import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductosComponent } from './productos/productos';
import { NuevoProducto } from './form/nuevo-producto/nuevo-producto';


export const routes: Routes = [
  { path: 'productos', component: ProductosComponent },
  { path: '', redirectTo: '/productos', pathMatch: 'full' }, {
    path: 'nuevo-producto', component: NuevoProducto

  }
];
