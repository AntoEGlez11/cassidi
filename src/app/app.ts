import { Component, signal } from '@angular/core';
import { MainLayout } from './components/layout/main-layout/main-layout';

@Component({
  selector: 'app-root',
  imports: [MainLayout],
  template: '<app-main-layout />',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cassidi');
}
