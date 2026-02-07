import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../componentes/navbar/navbar';
import { Hero } from '../../componentes-principal/hero/hero';
import { Features } from '../../componentes-principal/features/features';
import { ProductosDestacados } from '../../componentes-principal/productos-destacados/productos-destacados';
import { Footer } from '../../componentes/footer/footer';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [
    CommonModule,
    Navbar,
    Hero,
    Features,
    ProductosDestacados,
    Footer
  ],
  templateUrl: './principal.html',
  styleUrl: './principal.css',
})
export class Principal {

}
