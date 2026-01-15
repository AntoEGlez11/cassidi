import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Header],
  template: `
    <!-- Contenedor Principal: Altura mínima de pantalla, permitiendo scroll -->
    <div class="relative min-h-screen w-full bg-gray-50 flex flex-col">
      
      <!-- Top Fixed Header -->
      <app-header />

      <!-- Area de Contenido Central (Con padding-top para compensar header) -->
      <main class="flex-grow w-full relative pt-16">
         <router-outlet />
      </main>

    </div>
  `
})
export class MainLayout { }
