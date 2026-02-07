import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  rating: number;
  badge: string;
  delay: number;
}

@Component({
  selector: 'app-productos-destacados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos-destacados.html',
  styleUrl: './productos-destacados.css',
})
export class ProductosDestacados {
  products: Product[] = [
    {
      name: 'Camiseta Premium',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      price: 299,
      originalPrice: 399,
      rating: 4.9,
      badge: 'OFERTA',
      delay: 0
    },
    {
      name: 'Zapatillas Deportivas',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
      price: 899,
      originalPrice: 1199,
      rating: 4.8,
      badge: 'NUEVO',
      delay: 1
    },
    {
      name: 'Reloj Inteligente',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      price: 1499,
      originalPrice: 1999,
      rating: 5.0,
      badge: 'POPULAR',
      delay: 2
    },
    {
      name: 'Auriculares Inalámbricos',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      price: 699,
      originalPrice: 999,
      rating: 4.7,
      badge: 'OFERTA',
      delay: 2
    }
  ];
}
