import { Component } from '@angular/core';
import { NavBar } from '../nav-bar/nav-bar';

@Component({
  selector: 'app-header',
  imports: [NavBar],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  menuLinks = [
    { label: 'Sobre mí', url: 'personalMe' },
    { label: 'Habilidades', url: 'skills' },
    { label: 'Proyectos', url: 'projects' },
    { label: 'Contacto', url: 'contacts' },
  ];
}
