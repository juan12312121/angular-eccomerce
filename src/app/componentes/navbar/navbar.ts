import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Login } from '../../autenticacion/login/login';
import { Registro } from '../../autenticacion/registro/registro';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, Login, Registro],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements AfterViewInit {
  @ViewChild(Login) loginModal!: Login;
  @ViewChild(Registro) registroModal!: Registro;

  mobileMenuOpen = false;

  ngAfterViewInit() {
    // Escuchar eventos globales para abrir modales
    window.addEventListener('openLogin', () => this.openLoginModal());
    window.addEventListener('openRegister', () => this.openRegisterModal());
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }

  openLoginModal() {
    this.loginModal.open();
    this.closeMobileMenu();
  }

  openRegisterModal() {
    this.registroModal.open();
    this.closeMobileMenu();
  }
}
