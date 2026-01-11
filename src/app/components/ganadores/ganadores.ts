import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ganadores',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ganadores.html',
  styleUrls: ['./ganadores.css']
})
export class Ganadores {
  ganadores = [
    {
      nombre: 'María González',
      documento: '****5678',
      sorteo: 'Sorteo 1',
      fecha: 'Diciembre 2024'
    },
    {
      nombre: 'Carlos Rodríguez',
      documento: '****1234',
      sorteo: 'Sorteo 2',
      fecha: 'Noviembre 2024'
    },
    {
      nombre: 'Ana Pérez',
      documento: '****9876',
      sorteo: 'Sorteo 1',
      fecha: 'Octubre 2024'
    }
  ];
}