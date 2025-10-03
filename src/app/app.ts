import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'hoja-de-vida';

  constructor(private router: Router) {}

  goToPersonalMe() {
    console.log('Navegando a PersonalMe');
    this.router.navigate(['/CV/personalMe']);
  }

}
