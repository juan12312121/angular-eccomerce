import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FooterColumn {
  title: string;
  links: { text: string; url: string }[];
}

interface SocialLink {
  icon: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  currentYear = new Date().getFullYear();

  footerColumns: FooterColumn[] = [
    {
      title: 'Compañía',
      links: [
        { text: 'Sobre Nosotros', url: '#' },
        { text: 'Blog', url: '#' },
        { text: 'Carreras', url: '#' }
      ]
    },
    {
      title: 'Soporte',
      links: [
        { text: 'Centro de Ayuda', url: 'contacto.html' },
        { text: 'Contacto', url: 'contacto.html' },
        { text: 'FAQ', url: '#' }
      ]
    }
  ];

  socialLinks: SocialLink[] = [
    { icon: 'fa-facebook-f', url: '#' },
    { icon: 'fa-twitter', url: '#' },
    { icon: 'fa-instagram', url: '#' }
  ];

  legalLinks = [
    { text: 'Privacidad', url: '#' },
    { text: 'Términos', url: '#' },
    { text: 'Cookies', url: '#' }
  ];
}
