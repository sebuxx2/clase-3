import { Injectable } from '@angular/core';
import { Producto } from '../interfaces/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Notebook Nova',
      precio: 850000,
      fechaAlta: new Date(2026, 5, 1)
    },
    {
      id: 2,
      nombre: 'Mouse gamer inalámbrico',
      precio: 25000,
      fechaAlta: new Date(2026, 5, 2)
    },
    {
      id: 3,
      nombre: 'Teclado Oficina',
      precio: 65000,
      fechaAlta: new Date(2026, 5, 3)
    }
  ];

  constructor() {}

  getProductos(): Producto[] {
    return this.productos;
  }

  addProducto(producto: Producto): void {
    this.productos.push(producto);
  }

  deleteProducto(id: number): void {
    this.productos = this.productos.filter(producto => producto.id !== id);
  }
}