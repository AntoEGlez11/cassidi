import { Component, signal, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <header class="fixed top-0 left-0 w-full z-50 bg-white shadow-sm h-16 flex items-center justify-between px-6">
      
      <!-- Logo -->
      <a routerLink="/" class="text-2xl font-black bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent uppercase tracking-wider">
        Cassidi
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-8">
        <a routerLink="/" routerLinkActive="text-amber-600 font-bold" [routerLinkActiveOptions]="{exact: true}" class="text-gray-600 hover:text-amber-500 font-medium transition-colors cursor-pointer">Inicio</a>
        <a routerLink="/catalog" routerLinkActive="text-amber-600 font-bold" class="text-gray-600 hover:text-amber-500 font-medium transition-colors cursor-pointer">Catálogo</a>

        <a routerLink="/contact" routerLinkActive="text-amber-600 font-bold" class="text-gray-600 hover:text-amber-500 font-medium transition-colors cursor-pointer">Contacto</a>
      </nav>

      <!-- Desktop Actions -->
      <div class="hidden md:flex items-center gap-4">
        <ng-container *ngIf="user$ | async; else guestDesktop">
            <a routerLink="/dashboard" class="bg-amber-500 text-gray-900 px-5 py-2 rounded-lg hover:bg-amber-400 transition-colors font-bold text-sm cursor-pointer shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Ir al Dashboard
            </a>
        </ng-container>
        <ng-template #guestDesktop>
            <a routerLink="/login" class="text-gray-500 hover:text-amber-600 font-medium transition-colors cursor-pointer">Login</a>
            <a routerLink="/register" class="bg-gray-900 text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition-colors font-medium text-sm cursor-pointer">Registro</a>
        </ng-template>
      </div>

      <!-- Mobile Menu Button (Hamburger) -->
      <button (click)="toggleMenu()" class="md:hidden text-gray-700 hover:text-amber-600 focus:outline-none">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>

      <!-- Mobile Overlay Menu -->
      <div *ngIf="isMenuOpen()" class="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-40 md:hidden" (click)="toggleMenu()"></div>

      <div class="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col p-6 overflow-y-auto"
           [class.translate-x-full]="!isMenuOpen()"
           [class.translate-x-0]="isMenuOpen()">
        
        <div class="flex justify-between items-center mb-8">
          <span class="text-xl font-bold text-gray-900">MENÚ</span>
          <button (click)="toggleMenu()" class="text-gray-500 hover:text-red-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav class="flex flex-col gap-6">
          <a routerLink="/" (click)="toggleMenu()" class="text-lg font-medium text-gray-700 hover:text-amber-600">Inicio</a>
          <a routerLink="/catalog" (click)="toggleMenu()" class="text-lg font-medium text-gray-700 hover:text-amber-600">Catálogo</a>

          <a routerLink="/contact" (click)="toggleMenu()" class="text-lg font-medium text-gray-700 hover:text-amber-600">Contacto</a>
        </nav>

        <div class="mt-auto flex flex-col gap-3">
            <ng-container *ngIf="user$ | async; else guestMobile">
                <a routerLink="/dashboard" (click)="toggleMenu()" class="w-full bg-amber-500 text-gray-900 py-3 rounded-lg font-bold hover:bg-amber-400 text-center block shadow-md">
                    Ir al Dashboard
                </a>
            </ng-container>
            <ng-template #guestMobile>
                <a routerLink="/login" (click)="toggleMenu()" class="w-full border border-gray-300 py-3 rounded-lg font-medium text-gray-700 text-center block">Iniciar Sesión</a>
                <a routerLink="/register" (click)="toggleMenu()" class="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 text-center block">Registrarse</a>
            </ng-template>
        </div>

      </div>

    </header>
  `
})
export class Header {
  private auth = inject(AuthService);
  user$ = this.auth.user$;
  isMenuOpen = signal(false);

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }
}
