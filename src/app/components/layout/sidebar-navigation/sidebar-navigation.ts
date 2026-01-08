import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar-navigation',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Trigger Area (Left Edge) -->
    <div class="fixed top-0 left-0 h-full w-4 z-50 group hover:w-64 transition-all duration-300">
      
      <!-- Indicador visual (Barra vertical) -->
      <div class="absolute left-0 top-1/2 -translate-y-1/2 h-24 w-1 bg-amber-500 rounded-r-full group-hover:opacity-0 transition-opacity"></div>

      <!-- Contenido del Sidebar -->
      <div class="absolute top-0 left-0 w-64 h-full bg-white/95 backdrop-blur-md shadow-2xl transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 flex flex-col p-6 border-r border-gray-100">
        
        <div class="mb-10">
          <span class="text-3xl font-bold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
            Cassidi
          </span>
        </div>

        <nav class="flex flex-col gap-4">
          <a routerLink="/catalog" class="text-lg text-gray-700 font-medium hover:text-amber-600 hover:bg-amber-50 p-2 rounded-md transition-all">
            Catálogo
          </a>
          <a routerLink="/contact" class="text-lg text-gray-700 font-medium hover:text-amber-600 hover:bg-amber-50 p-2 rounded-md transition-all">
            Contacto
          </a>
        </nav>
      </div>
    </div>
  `
})
export class SidebarNavigation { }
