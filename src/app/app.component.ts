import { Component, Signal } from '@angular/core';
// import { RouterOutlet } from "../../node_modules/@angular/router/index";
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  // imports: [RouterOutlet],
  templateUrl: './app.component.html',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  // styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'rh-app';
}
