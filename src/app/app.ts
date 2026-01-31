import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,               // ✅ REQUIRED
  imports: [RouterOutlet],        // ✅ REQUIRED for <router-outlet>
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('person-management-app');
}
