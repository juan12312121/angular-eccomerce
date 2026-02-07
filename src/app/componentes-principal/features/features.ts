import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  icon: string;
  title: string;
  description: string;
  delay: number;
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class Features {
  features: Feature[] = [
    {
      icon: 'fa-truck',
      title: 'Envío Rápido',
      description: 'Entrega en 24-48 horas en toda la república. Seguimiento en tiempo real de tu paquete.',
      delay: 0
    },
    {
      icon: 'fa-shield-alt',
      title: '100% Seguro',
      description: 'Tus datos están protegidos con encriptación SSL. Compra con confianza garantizada.',
      delay: 1
    },
    {
      icon: 'fa-dollar-sign',
      title: 'Mejores Precios',
      description: 'Comparamos constantemente precios. Obtén los mejores descuentos y ofertas exclusivas.',
      delay: 2
    },
    {
      icon: 'fa-star',
      title: 'Calidad Garantizada',
      description: 'Todos nuestros productos pasan rigurosos controles de calidad antes de llegar a ti.',
      delay: 0
    },
    {
      icon: 'fa-undo',
      title: 'Devoluciones Fáciles',
      description: 'Si no estás satisfecho, devuelve en 30 días. Reembolso 100% garantizado sin preguntas.',
      delay: 1
    },
    {
      icon: 'fa-headset',
      title: 'Soporte 24/7',
      description: 'Nuestro equipo está disponible las 24 horas para ayudarte con cualquier pregunta.',
      delay: 2
    }
  ];
}
