import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  isVisible = false;

  open() {
    this.isVisible = true;
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.isVisible = false;
    document.body.style.overflow = 'auto';
  }

  closeOnOutsideClick(event: MouseEvent) {
    if ((event.target as HTMLElement).id === 'registerModal') {
      this.close();
    }
  }

  onSubmit(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const name = (form.querySelector('input[type="text"]') as HTMLInputElement).value;
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement).value;

    // Aquí puedes agregar tu lógica de registro
    console.log('Registro:', { name, email });
    alert('¡Registro exitoso! Bienvenido ' + name);
    this.close();
  }

  switchToLogin() {
    this.close();
    // Emitir evento para abrir login
    const event = new CustomEvent('openLogin');
    window.dispatchEvent(event);
  }
}
