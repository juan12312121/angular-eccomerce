import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Stat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero{
  stats: Stat[] = [
    { value: '50K+', label: 'Productos' },
    { value: '100K+', label: 'Clientes' },
    { value: '4.9★', label: 'Calificación' }
  ];
}
