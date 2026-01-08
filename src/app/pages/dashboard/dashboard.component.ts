import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="min-h-screen bg-gray-50 pt-24 px-4 pb-12">
      <div class="container mx-auto max-w-6xl">
        
        <!-- Welcome Header -->
        <header class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4" *ngIf="user$ | async as user">
          <div>
            <div class="flex items-center gap-3 mb-1">
               <span *ngIf="isAdmin(user.email)" class="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Modo Administrador</span>
               <span *ngIf="!isAdmin(user.email)" class="bg-blue-100 text-blue-600 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Cliente Corporativo</span>
            </div>
            <h1 class="text-3xl font-black text-gray-900">Dashboard {{ isAdmin(user.email) ? 'Gerencial' : '' }}</h1>
            <p class="text-gray-500 font-medium">
              Bienvenido de nuevo, <span class="text-gray-900 font-bold">{{ user.email }}</span>
            </p>
          </div>
          <div class="flex gap-3">
             <button class="bg-white border border-gray-200 text-gray-700 font-bold px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
                 {{ isAdmin(user.email) ? 'Configuración' : 'Soporte' }}
             </button>
             <button (click)="logout()" class="bg-gray-900 text-white font-bold px-6 py-2 rounded-xl hover:bg-gray-800 transition-colors shadow-lg hover:shadow-gray-900/20">
                 Cerrar Sesión
             </button>
          </div>
        </header>

        <!-- Stats Grid (Widgets) -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10" *ngIf="user$ | async as user">
           
           <!-- Card 1: Orders (Dynamic Label) -->
           <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
             <div class="absolute right-0 top-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 opacity-50 group-hover:scale-110 transition-transform"></div>
             <div class="relative z-10">
                 <div class="flex items-center gap-3 mb-4">
                     <div class="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                         <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                     </div>
                     <span class="text-gray-500 font-bold text-sm uppercase tracking-wide">{{ isAdmin(user.email) ? 'Pedidos Totales' : 'Pedidos Activos' }}</span>
                 </div>
                 <h3 class="text-4xl font-black text-gray-900 mb-1">{{ isAdmin(user.email) ? '1,284' : '3' }}</h3>
                 <p class="text-sm text-green-500 font-bold flex items-center gap-1">
                     <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                     {{ isAdmin(user.email) ? '+45 hoy' : '1 en tránsito hoy' }}
                 </p>
             </div>
           </div>

           <!-- Card 2: Spend/Revenue -->
           <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
             <div class="absolute right-0 top-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-8 -mt-8 opacity-50 group-hover:scale-110 transition-transform"></div>
             <div class="relative z-10">
                 <div class="flex items-center gap-3 mb-4">
                     <div class="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                         <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                     </div>
                     <span class="text-gray-500 font-bold text-sm uppercase tracking-wide">{{ isAdmin(user.email) ? 'Ingresos Mes' : 'Gasto Mensual' }}</span>
                 </div>
                 <h3 class="text-4xl font-black text-gray-900 mb-1">{{ isAdmin(user.email) ? '$850k' : '$12,450' }}</h3>
                 <p class="text-sm text-gray-400 font-medium">
                     +15% vs mes anterior
                 </p>
             </div>
           </div>

           <!-- Card 3: Status/Alerts -->
           <div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
             <div class="absolute right-0 top-0 w-32 h-32 bg-amber-50 rounded-bl-full -mr-8 -mt-8 opacity-50 group-hover:scale-110 transition-transform"></div>
             <div class="relative z-10">
                 <div class="flex items-center gap-3 mb-4">
                     <div class="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                         <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
                     </div>
                     <span class="text-gray-500 font-bold text-sm uppercase tracking-wide">{{ isAdmin(user.email) ? 'Alertas Stock' : 'Nivel de Cuenta' }}</span>
                 </div>
                 <h3 class="text-4xl font-black mb-1 {{ isAdmin(user.email) ? 'text-red-500' : 'text-amber-500' }}">{{ isAdmin(user.email) ? '5' : 'Gold' }}</h3>
                 <p class="text-sm text-gray-400 font-medium">
                     {{ isAdmin(user.email) ? 'Productos bajos' : 'Envío gratis en todo.' }}
                 </p>
             </div>
           </div>
        </div>

        <!-- Main Content Split -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <!-- Recent Activity (Table) -->
            <div class="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-xl font-bold text-gray-900">Actividad Reciente</h3>
                    <button class="text-amber-600 font-bold text-sm hover:underline">Ver todo</button>
                </div>
                
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                        <thead>
                            <tr class="text-gray-400 text-xs uppercase border-b border-gray-100">
                                <th class="pb-3 font-bold">ID Pedido</th>
                                <th class="pb-3 font-bold">Fecha</th>
                                <th class="pb-3 font-bold">Estado</th>
                                <th class="pb-3 font-bold text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody class="text-sm">
                            <tr class="group hover:bg-gray-50 transition-colors">
                                <td class="py-4 font-bold text-gray-900">#ORD-2839</td>
                                <td class="py-4 text-gray-500">Hoy, 10:30 AM</td>
                                <td class="py-4"><span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">En Camino</span></td>
                                <td class="py-4 text-right font-bold text-gray-900">$2,450.00</td>
                            </tr>
                             <tr class="group hover:bg-gray-50 transition-colors">
                                <td class="py-4 font-bold text-gray-900">#ORD-2835</td>
                                <td class="py-4 text-gray-500">Ayer, 4:15 PM</td>
                                <td class="py-4"><span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Entregado</span></td>
                                <td class="py-4 text-right font-bold text-gray-900">$850.50</td>
                            </tr>
                             <tr class="group hover:bg-gray-50 transition-colors">
                                <td class="py-4 font-bold text-gray-900">#ORD-2810</td>
                                <td class="py-4 text-gray-500">05 Ene 2026</td>
                                <td class="py-4"><span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-bold">Procesando</span></td>
                                <td class="py-4 text-right font-bold text-gray-900">$5,120.00</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Profile/Manager Card -->
            <div class="bg-gray-900 rounded-3xl shadow-xl p-8 text-white relative overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-br from-amber-600/20 to-transparent"></div>
                <div class="relative z-10">
                    <h3 class="text-lg font-bold mb-6">Tu Ejecutivo Asignado</h3>
                    
                    <div class="flex items-center gap-4 mb-6">
                        <div class="w-16 h-16 rounded-2xl bg-gray-700 overflow-hidden border-2 border-amber-500">
                             <img src="https://randomuser.me/api/portraits/women/44.jpg" class="w-full h-full object-cover">
                        </div>
                        <div>
                            <p class="font-bold text-lg">Carla Torres</p>
                            <p class="text-gray-400 text-sm">Gerente de Cuentas Clave</p>
                        </div>
                    </div>

                    <div class="space-y-4 text-sm">
                        <div class="flex items-center gap-3 text-gray-300">
                             <svg class="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                             +52 (55) 5555-0000 ext. 104
                        </div>
                        <div class="flex items-center gap-3 text-gray-300">
                             <svg class="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                             carla.torres@cassidi.mx
                        </div>
                    </div>

                    <button class="w-full mt-8 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold py-3 rounded-xl transition-colors">
                        Agendar Llamada
                    </button>
                </div>
            </div>

        </div>

      </div>
    </div>
  `
})
export class DashboardComponent {
    private auth = inject(AuthService);
    private router = inject(Router);

    user$ = this.auth.user$;

    // Simulación simple de rol basada en el email
    isAdmin(email: string | null | undefined): boolean {
        return email === 'admin@cassidi.mx';
    }

    async logout() {
        await this.auth.logout();
        this.router.navigate(['/login']);
    }
}
