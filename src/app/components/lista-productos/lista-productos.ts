import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosService } from '../../services/productos';
import { Producto } from '../../interfaces/producto';
import { DescuentoPipe } from '../../pipes/descuento';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule, DescuentoPipe],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css'
})
export class ListaProductosComponent implements OnInit {

  productos: Producto[] = [];
  porcentajeDescuento: number = 15;

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.productos = this.productosService.getProductos();
  }

  agregarProducto(): void {
    const nuevoProducto: Producto = {
      id: new Date().getTime(),
      nombre: 'Producto nuevo',
      precio: 50000,
      fechaAlta: new Date()
    };

    this.productosService.addProducto(nuevoProducto);
    this.productos = this.productosService.getProductos();
  }

  eliminarProducto(id: number): void {
    this.productosService.deleteProducto(id);
    this.productos = this.productosService.getProductos();
  }

}