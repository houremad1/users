import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserData } from "./components/user-data/user-data";


@Component({
  selector: 'app-root',
  imports: [ UserData],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('users');
}
