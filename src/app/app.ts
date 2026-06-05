import { Component } from '@angular/core';
import { ListaProductosComponent } from './components/lista-productos/lista-productos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaProductosComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'clase-3';
}