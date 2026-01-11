import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sorteos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sorteos.html',
  styleUrls: ['./sorteos.css']
})
export class Sorteos {
  sorteos = [
    {
      id: 1,
      nombre: 'Sorteo 1',
      premio: 'Viaje todo pagado para 2 personas',
      fecha: '30 de Enero 2025',
      detalles: [
        'Fecha del sorteo: 30 de Enero 2025',
        'Premios adicionales sorpresa',
        'Participación automática'
      ]
    },
    {
      id: 2,
      nombre: 'Sorteo 2',
      premio: 'Smartphone último modelo',
      fecha: '15 de Febrero 2025',
      detalles: [
        'Fecha del sorteo: 15 de Febrero 2025',
        'Múltiples premios tecnológicos',
        'Mayor probabilidad de ganar'
      ]
    }
  ];
}