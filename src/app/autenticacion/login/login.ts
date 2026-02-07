import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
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
    if ((event.target as HTMLElement).id === 'loginModal') {
      this.close();
    }
  }

  onSubmit(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement).value;

    // Aquí puedes agregar tu lógica de autenticación
    console.log('Login:', email);
    alert('¡Login exitoso! ' + email);
    this.close();
  }

  switchToRegister() {
    this.close();
    // Emitir evento para abrir registro
    const event = new CustomEvent('openRegister');
    window.dispatchEvent(event);
  }
}
