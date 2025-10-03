// personal-me.component.ts
import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-personal-me',
  standalone: true,
  templateUrl: './personal-me.html',
  styleUrls: ['./personal-me.css'],
})
export class PersonalMe {
  constructor(private router: Router, private route: ActivatedRoute) {}

  goToContacts() {
    // Sube un nivel y va al sibling 'contacts' (ej: /CV/personalMe -> /CV/contacts)
    this.router.navigate(['../contacts'], { relativeTo: this.route });
  }
}
