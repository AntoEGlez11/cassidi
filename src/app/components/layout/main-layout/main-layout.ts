import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Header],
  template: `
    <!-- Contenedor Principal: Pantalla completa, SIN scroll -->
    <div class="relative h-screen w-screen overflow-hidden bg-gray-50 flex flex-col">
      
      <!-- Top Fixed Header -->
      <app-header />

      <!-- Area de Contenido Central (Con padding-top para compensar header) -->
      <!-- OJO: overflow-hidden para asegurar que NO haya scroll global -->
      <main class="flex-grow w-full h-full pt-16 overflow-hidden relative">
         <router-outlet />
      </main>

    </div>
  `
})
export class MainLayout { }
