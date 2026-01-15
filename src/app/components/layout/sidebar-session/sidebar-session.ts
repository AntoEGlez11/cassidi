import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar-session',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Trigger Area (Right Edge) -->
    <div class="fixed top-0 right-0 h-full w-2 z-40 group hover:w-80 transition-all duration-300">
      
      <!-- Visible hint (optional vertical bar) -->
      <div class="absolute right-0 top-1/2 -translate-y-1/2 h-24 w-1 bg-gray-300 rounded-l-full group-hover:opacity-0 transition-opacity"></div>

      <!-- Sidebar Content -->
      <div class="absolute top-0 right-0 w-80 h-full bg-white shadow-2xl transform translate-x-full group-hover:translate-x-0 transition-transform duration-300 flex flex-col p-6 z-50 border-l border-gray-100 overflow-y-auto">
        
        <div class="mb-8">
          <h3 class="text-xl font-bold text-gray-800 mb-2">Mi Cuenta</h3>
          <p class="text-sm text-gray-500">Accede para gestionar tus pedidos.</p>
        </div>

        <!-- Navigation Links (Moved from Left Sidebar) -->
         <nav class="flex flex-col gap-2 mb-6 border-b border-gray-100 pb-6">
          <a routerLink="/" class="text-gray-700 hover:text-amber-600 font-medium py-2 px-2 hover:bg-gray-50 rounded transition-colors flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
            Inicio
          </a>
          <a routerLink="/catalog" class="text-gray-700 hover:text-amber-600 font-medium py-2 px-2 hover:bg-gray-50 rounded transition-colors flex items-center gap-3">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
            Catálogo
          </a>
          <a routerLink="/contact" class="text-gray-700 hover:text-amber-600 font-medium py-2 px-2 hover:bg-gray-50 rounded transition-colors flex items-center gap-3">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
            </svg>
            Contacto
          </a>
        </nav>

        <a routerLink="/login" class="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white font-medium py-3 rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-200 mb-4 flex items-center justify-center gap-2">
          <span>Iniciar Sesión</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 2.062-5M12 12h9" />
          </svg>
        </a>

        <a routerLink="/register" class="w-full border border-gray-200 text-gray-700 font-medium py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex justify-center items-center">
          Registrarse
        </a>

        <div class="mt-auto pt-6 border-t border-gray-100">
          <a href="#" class="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition-colors">Ayuda</a>
          <a href="#" class="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition-colors">Términos y Condiciones</a>
        </div>
      </div>
      
      <!-- Overlay (optional, to dim background when open) -->
      <!-- <div class="fixed inset-0 bg-black/20 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 -z-10"></div> -->
    </div>
  `
})
export class SidebarSession { }
