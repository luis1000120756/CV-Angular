import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule,
} from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [NgFor, RouterLink, RouterModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  @Input() links: { label: string; url: string }[] = [];
  constructor(private router: Router) {}

  goToContacts() {
    console.log('Click detectado desde Navbar');
    this.router.navigate(['CV/contacts']);  // 👈 absoluto
  }
}
