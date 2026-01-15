import { Component, inject } from '@angular/core';
declare var XLSX: any;
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';
import { SupplierService } from '../../services/supplier.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Product } from '../../models/product.model';
import { Supplier } from '../../models/supplier.model';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="min-h-screen bg-gray-50 pt-24 px-4 pb-12">
      <div class="container mx-auto max-w-7xl">
        
        <!-- Header con Bienvenida y Tabs -->
        <header class="mb-8" *ngIf="user$ | async as user">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                   <span class="bg-gray-900 text-amber-500 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">Administración</span>
                   <h1 class="text-3xl font-black text-gray-900">Panel de Control</h1>
                   <p class="text-gray-500 font-medium">Gestión integral de CassiDi</p>
                </div>
                <button (click)="logout()" class="text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
                    Cerrar Sesión
                </button>
            </div>

            <!-- Tabs de Navegación -->
            <div class="flex flex-wrap gap-2 border-b border-gray-200 pb-1">
                <button (click)="currentTab = 'resumen'" 
                        [class.text-amber-600]="currentTab === 'resumen'" 
                        [class.border-amber-600]="currentTab === 'resumen'"
                        class="px-6 py-3 font-bold text-gray-500 hover:text-amber-600 border-b-2 border-transparent hover:border-amber-300 transition-all">
                    Resumen
                </button>
                <button (click)="currentTab = 'inventario'"
                        [class.text-amber-600]="currentTab === 'inventario'"
                        [class.border-amber-600]="currentTab === 'inventario'"
                        class="px-6 py-3 font-bold text-gray-500 hover:text-amber-600 border-b-2 border-transparent hover:border-amber-300 transition-all">
                    Inventario
                </button>
                <button (click)="currentTab = 'proveedores'"
                        [class.text-amber-600]="currentTab === 'proveedores'"
                        [class.border-amber-600]="currentTab === 'proveedores'"
                        class="px-6 py-3 font-bold text-gray-500 hover:text-amber-600 border-b-2 border-transparent hover:border-amber-300 transition-all">
                    Proveedores
                </button>
                <button (click)="currentTab = 'pedidos'"
                        [class.text-amber-600]="currentTab === 'pedidos'"
                        [class.border-amber-600]="currentTab === 'pedidos'"
                        class="px-6 py-3 font-bold text-gray-500 hover:text-amber-600 border-b-2 border-transparent hover:border-amber-300 transition-all">
                    Pedidos
                </button>
            </div>
        </header>

        <!-- VISTA: RESUMEN -->
        <div *ngIf="currentTab === 'resumen'" class="space-y-8 animate-fade-in">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                <!-- KPI Cards -->
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p class="text-gray-500 text-sm font-bold uppercase mb-2">Valor Inventario</p>
                    <h3 class="text-3xl font-black text-gray-900">$458,200</h3>
                    <p class="text-green-500 text-sm font-bold mt-1 max-w-max bg-green-50 px-2 py-0.5 rounded">+12% vs mes pasado</p>
                </div>
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p class="text-gray-500 text-sm font-bold uppercase mb-2">Productos Totales</p>
                    <h3 class="text-3xl font-black text-gray-900">1,450</h3>
                    <p class="text-gray-400 text-sm font-bold mt-1">SKUs activos</p>
                </div>
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p class="text-gray-500 text-sm font-bold uppercase mb-2">Pedidos Pendientes</p>
                    <h3 class="text-3xl font-black text-amber-500">8</h3>
                    <p class="text-amber-600 text-sm font-bold mt-1 cursor-pointer hover:underline" (click)="currentTab = 'pedidos'">Ver pedidos</p>
                </div>
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p class="text-gray-500 text-sm font-bold uppercase mb-2">Stock Bajo</p>
                    <h3 class="text-3xl font-black text-red-500">12</h3>
                    <p class="text-red-600 text-sm font-bold mt-1 cursor-pointer hover:underline" (click)="currentTab = 'inventario'">Ver alertas</p>
                </div>
            </div>
            
            <!-- Acciones Rápidas -->
            <div class="bg-gray-900 text-white p-8 rounded-3xl relative overflow-hidden">
                <div class="absolute right-0 top-0 opacity-10 w-64 h-64 bg-amber-500 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <h3 class="text-xl font-bold mb-4 relative z-10">Acciones Rápidas</h3>
                <div class="flex flex-wrap gap-4 relative z-10">
                    <button (click)="currentTab = 'inventario'" class="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-6 py-3 rounded-xl transition-colors">
                        + Nuevo Producto
                    </button>
                    <button (click)="currentTab = 'proveedores'" class="bg-gray-800 hover:bg-gray-700 text-white font-bold px-6 py-3 rounded-xl transition-colors border border-gray-700">
                        + Registrar Proveedor
                    </button>
                    <button (click)="seedData()" class="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-xl transition-colors shadow-lg hover:shadow-purple-500/20">
                        ⚡ Generar Datos Demo
                    </button>
                </div>
            </div>
        </div>

        <!-- VISTA: INVENTARIO -->
        <div *ngIf="currentTab === 'inventario'" class="animate-fade-in">
            <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div class="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 class="text-lg font-bold text-gray-900">Listado de Productos</h3>
                    <div class="flex gap-2">
                        <button (click)="downloadProductTemplate()" class="bg-blue-100 text-blue-700 text-sm font-bold px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                            Plantilla
                        </button>
                        <button (click)="fileInputProduct.click()" class="bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-green-500 transition-colors flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                            Importar Excel
                        </button>
                        <input #fileInputProduct type="file" (change)="onFileChangeProduct($event)" class="hidden" accept=".xlsx, .xls">
                        <button (click)="openProductModal()" class="bg-gray-900 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                            + Agregar Producto
                        </button>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                         <thead class="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
                            <tr>
                                <th class="px-6 py-4">Producto</th>
                                <th class="px-6 py-4">Categoría</th>
                                <th class="px-6 py-4 text-right">Costo</th>
                                <th class="px-6 py-4 text-right">Precio Público</th>
                                <th class="px-6 py-4 text-center">Stock</th>
                                <th class="px-6 py-4 text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            <tr *ngFor="let product of products$ | async" class="hover:bg-gray-50 transition-colors">
                                <td class="px-6 py-4">
                                    <div class="flex items-center gap-3">
                                        <div class="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden">
                                            <img [src]="product.image" class="w-full h-full object-cover">
                                        </div>
                                        <div>
                                            <p class="font-bold text-gray-900">{{ product.name }}</p>
                                            <p class="text-xs text-gray-400">SKU: {{ product.sku || 'N/A' }}</p>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-6 py-4 text-sm text-gray-600">{{ product.category }}</td>
                                <td class="px-6 py-4 text-right text-sm font-medium text-gray-500">\${{ product.supplierPrice || 0 | number:'1.2-2' }}</td>
                                <td class="px-6 py-4 text-right text-sm font-bold text-gray-900">\${{ product.price | number:'1.2-2' }}</td>
                                <td class="px-6 py-4 text-center">
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                          [ngClass]="(product.stock || 0) < 10 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'">
                                        {{ product.stock || 0 }} pzs
                                    </span>
                                </td>
                                <td class="px-6 py-4 text-center">
                                    <button (click)="openProductModal(product)" class="text-blue-600 hover:text-blue-800 font-bold text-xs mr-3">Editar</button>
                                    <button (click)="deleteProduct(product.id)" class="text-red-500 hover:text-red-700 font-bold text-xs">Borrar</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- VISTA: PROVEEDORES -->
        <div *ngIf="currentTab === 'proveedores'" class="animate-fade-in">
             <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div class="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 class="text-lg font-bold text-gray-900">Directorio de Proveedores</h3>
                    <div class="flex gap-2">
                        <button (click)="downloadSupplierTemplate()" class="bg-blue-100 text-blue-700 text-sm font-bold px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                            Plantilla
                        </button>
                        <button (click)="fileInputSupplier.click()" class="bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-green-500 transition-colors flex items-center gap-2">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                            Importar Excel
                        </button>
                        <input #fileInputSupplier type="file" (change)="onFileChangeSupplier($event)" class="hidden" accept=".xlsx, .xls">
                        <button (click)="openSupplierModal()" class="bg-amber-500 text-gray-900 text-sm font-bold px-4 py-2 rounded-lg hover:bg-amber-400 transition-colors">
                            + Nuevo Proveedor
                        </button>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                         <thead class="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
                            <tr>
                                <th class="px-6 py-4">Empresa / Nombre</th>
                                <th class="px-6 py-4">Contacto</th>
                                <th class="px-6 py-4">Dirección</th>
                                <th class="px-6 py-4 text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            <tr *ngFor="let supplier of suppliers$ | async" class="hover:bg-gray-50 transition-colors">
                                <td class="px-6 py-4 font-bold text-gray-900">{{ supplier.name }}</td>
                                <td class="px-6 py-4 text-sm text-gray-600">
                                    <div class="flex flex-col">
                                        <span>{{ supplier.email }}</span>
                                        <span class="text-xs text-gray-400">{{ supplier.phone }}</span>
                                    </div>
                                </td>
                                <td class="px-6 py-4 text-sm text-gray-500">{{ supplier.address || 'Sin dirección' }}</td>
                                <td class="px-6 py-4 text-center">
                                    <button (click)="openSupplierModal(supplier)" class="text-blue-600 hover:text-blue-800 font-bold text-xs mr-3">Editar</button>
                                    <button (click)="deleteSupplier(supplier.id)" class="text-red-500 hover:text-red-700 font-bold text-xs">Borrar</button>
                                </td>
                            </tr>
                            <tr *ngIf="(suppliers$ | async)?.length === 0">
                                <td colspan="4" class="px-6 py-8 text-center text-gray-400">
                                    No hay proveedores registrados aún.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- VISTA: PEDIDOS -->
        <div *ngIf="currentTab === 'pedidos'" class="animate-fade-in">
             <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
                <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Gestión de Pedidos</h3>
                <p class="text-gray-500 max-w-md mx-auto">
                    Aquí podrás visualizar y cambiar el estado de los pedidos de tus clientes (Pendiente, Enviado, Entregado).
                    <br><span class="text-xs text-amber-600 font-bold mt-2 block">Próximamente Integrado</span>
                </p>
             </div>
        </div>

      </div>

      <!-- MODAL PRODUCTO -->
      <div *ngIf="showProductModal" class="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden">
              <div class="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                  <h3 class="text-xl font-bold text-gray-900">{{ editingProduct ? 'Editar Producto' : 'Nuevo Producto' }}</h3>
                  <button (click)="closeProductModal()" class="text-gray-400 hover:text-red-500">
                      <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
              </div>
              <div class="p-8 max-h-[80vh] overflow-y-auto">
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div class="col-span-2">
                          <label class="block text-sm font-bold text-gray-700 mb-2">Nombre del Producto</label>
                          <input [(ngModel)]="tempProduct.name" type="text" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                      </div>
                      
                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">SKU / Código</label>
                          <input [(ngModel)]="tempProduct.sku" type="text" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                      </div>
                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">Categoría</label>
                          <select [(ngModel)]="tempProduct.category" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                              <option value="Herramientas">Herramientas</option>
                              <option value="Construcción">Construcción</option>
                              <option value="Tubería">Tubería</option>
                              <option value="Eléctrico">Eléctrico</option>
                              <option value="Tornillería">Tornillería</option>
                              <option value="Hogar">Hogar</option>
                          </select>
                      </div>

                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">Costo Proveedor ($)</label>
                          <input [(ngModel)]="tempProduct.supplierPrice" type="number" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium" placeholder="0.00">
                      </div>
                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">Precio Público ($)</label>
                          <input [(ngModel)]="tempProduct.price" type="number" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium" placeholder="0.00">
                      </div>

                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">Stock Actual</label>
                          <input [(ngModel)]="tempProduct.stock" type="number" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                      </div>
                      <div>
                           <label class="block text-sm font-bold text-gray-700 mb-2">Proveedor</label>
                           <select [(ngModel)]="tempProduct.supplierId" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                               <option [ngValue]="null">-- Seleccionar --</option>
                               <option *ngFor="let s of suppliers$ | async" [value]="s.id">{{ s.name }}</option>
                           </select>
                      </div>

                      <div class="col-span-2">
                          <label class="block text-sm font-bold text-gray-700 mb-2">Descripción</label>
                          <textarea [(ngModel)]="tempProduct.description" rows="3" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"></textarea>
                      </div>
                       <div class="col-span-2">
                          <label class="block text-sm font-bold text-gray-700 mb-2">URL Imagen</label>
                          <input [(ngModel)]="tempProduct.image" type="text" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                      </div>
                  </div>
              </div>
              <div class="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                  <button (click)="closeProductModal()" class="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors">Cancelar</button>
                  <button (click)="saveProduct()" class="px-8 py-3 rounded-xl font-bold text-gray-900 bg-amber-500 hover:bg-amber-400 transition-colors shadow-lg hover:shadow-amber-500/20">
                      {{ editingProduct ? 'Guardar Cambios' : 'Crear Producto' }}
                  </button>
              </div>
          </div>
      </div>

      <!-- MODAL PROVEEDOR -->
      <div *ngIf="showSupplierModal" class="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
               <div class="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                  <h3 class="text-xl font-bold text-gray-900">{{ editingSupplier ? 'Editar Proveedor' : 'Nuevo Proveedor' }}</h3>
                  <button (click)="closeSupplierModal()" class="text-gray-400 hover:text-red-500">
                      <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
              </div>
              <div class="p-8 max-h-[80vh] overflow-y-auto">
                  <div class="space-y-6">
                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">Nombre / Empresa</label>
                          <input [(ngModel)]="tempSupplier.name" type="text" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                      </div>
                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">Email de Contacto</label>
                          <input [(ngModel)]="tempSupplier.email" type="email" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                      </div>
                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">Teléfono</label>
                          <input [(ngModel)]="tempSupplier.phone" type="text" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium">
                      </div>
                      <div>
                          <label class="block text-sm font-bold text-gray-700 mb-2">Dirección Física</label>
                          <textarea [(ngModel)]="tempSupplier.address" rows="3" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"></textarea>
                      </div>
                  </div>
              </div>
               <div class="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                  <button (click)="closeSupplierModal()" class="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors">Cancelar</button>
                  <button (click)="saveSupplier()" class="px-8 py-3 rounded-xl font-bold text-white bg-gray-900 hover:bg-gray-800 transition-colors shadow-lg">
                      {{ editingSupplier ? 'Guardar Proveedor' : 'Registrar' }}
                  </button>
              </div>
          </div>
      </div>

    </div>
    `
})
export class DashboardComponent {
    private auth = inject(AuthService);
    private router = inject(Router);
    private productService = inject(ProductService);
    private supplierService = inject(SupplierService);

    user$ = this.auth.user$;
    products$: Observable<Product[]> = this.productService.getProducts();
    suppliers$: Observable<Supplier[]> = this.supplierService.getSuppliers();

    currentTab: 'resumen' | 'inventario' | 'proveedores' | 'pedidos' = 'resumen';

    // --- LOGICA DE PRODUCTOS ---
    showProductModal = false;
    editingProduct: Product | null = null;
    tempProduct: any = {};

    openProductModal(product?: Product) {
        this.editingProduct = product || null;
        this.tempProduct = product ? { ...product } : {
            name: '', price: 0, supplierPrice: 0, stock: 0, category: 'Herramientas', image: 'https://placehold.co/300x200', description: '', supplierId: null
        };
        this.showProductModal = true;
    }

    closeProductModal() {
        this.showProductModal = false;
        this.editingProduct = null;
        this.tempProduct = {};
    }

    async saveProduct() {
        console.log('Intentando guardar producto:', this.tempProduct);
        try {
            if (this.editingProduct) {
                // Actualizar
                await this.productService.updateProduct({ ...this.editingProduct, ...this.tempProduct });
                alert('Producto actualizado correctamente');
            } else {
                // Crear
                await this.productService.addProduct(this.tempProduct);
                alert('Producto creado correctamente');
            }
            this.closeProductModal();
        } catch (error) {
            console.error('Error guardando producto:', error);
            alert('Error al guardar producto: ' + (error as any).message);
        }
    }

    async deleteProduct(id: string | number) {
        if (!confirm('¿Estás seguro de borrar este producto?')) return;
        try {
            await this.productService.deleteProduct(id.toString());
        } catch (error) {
            console.error('Error borrando producto:', error);
        }
    }

    async onFileChangeProduct(evt: any) {
        const target: DataTransfer = <DataTransfer>(evt.target);
        if (target.files.length !== 1) throw new Error('Cannot use multiple files');
        const reader: FileReader = new FileReader();
        reader.onload = async (e: any) => {
            const bstr: string = e.target.result;
            const wb: any = XLSX.read(bstr, { type: 'binary' });
            const wsname: string = wb.SheetNames[0];
            const ws: any = wb.Sheets[wsname];
            const data = XLSX.utils.sheet_to_json(ws);

            console.log('Datos Excel Productos:', data);

            if (confirm(`Se encontraron ${data.length} productos. ¿Deseas importarlos?`)) {
                let successCount = 0;
                let errorCount = 0;
                for (const row of data as any[]) {
                    try {
                        const newProduct: Product = {
                            id: 'TEMP', // ID temporal, el servicio lo elimina al crear
                            name: row['Nombre'] || row['Producto'] || 'Sin Nombre',
                            price: Number(row['Precio']) || 0,
                            supplierPrice: Number(row['Costo']) || 0,
                            stock: Number(row['Stock']) || 0,
                            category: row['Categoria'] || 'Herramientas',
                            sku: row['SKU'] || '',
                            description: row['Descripcion'] || '',
                            image: row['Imagen'] || 'https://placehold.co/300x200',
                            supplierId: undefined
                        };
                        await this.productService.addProduct(newProduct);
                        successCount++;
                    } catch (error) {
                        console.error('Error importando producto row:', row, error);
                        errorCount++;
                    }
                }
                alert(`Importación finalizada.\nExitosos: ${successCount}\nFallidos: ${errorCount}`);
            }
        };
        reader.readAsBinaryString(target.files[0]);
    }

    downloadProductTemplate() {
        const data = [
            {
                Nombre: 'Ejemplo Martillo Premium',
                Precio: 150.50,
                Costo: 100.00,
                Stock: 50,
                Categoria: 'Herramientas',
                SKU: 'MART-001',
                Descripcion: 'Martillo de acero forjado',
                Imagen: ''
            }
        ];
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Plantilla Productos");
        XLSX.writeFile(wb, "plantilla_productos_cassidi.xlsx");
    }

    // --- LOGICA DE PROVEEDORES ---
    showSupplierModal = false;
    editingSupplier: Supplier | null = null;
    tempSupplier: any = {};

    openSupplierModal(supplier?: Supplier) {
        this.editingSupplier = supplier || null;
        this.tempSupplier = supplier ? { ...supplier } : { name: '', email: '', phone: '', address: '' };
        this.showSupplierModal = true;
    }

    closeSupplierModal() {
        this.showSupplierModal = false;
        this.editingSupplier = null;
        this.tempSupplier = {};
    }

    async saveSupplier() {
        console.log('Intentando guardar proveedor:', this.tempSupplier);
        try {
            if (this.editingSupplier) {
                await this.supplierService.updateSupplier({ ...this.editingSupplier, ...this.tempSupplier });
                alert('Proveedor actualizado correctamente');
            } else {
                await this.supplierService.addSupplier(this.tempSupplier);
                alert('Proveedor registrado correctamente');
            }
            this.closeSupplierModal();
        } catch (error) {
            console.error('Error guardando proveedor:', error);
            alert('Error al guardar proveedor: ' + (error as any).message);
        }
    }

    async deleteSupplier(id: string) {
        if (!confirm('¿Borrar proveedor?')) return;
        await this.supplierService.deleteSupplier(id);
    }

    async onFileChangeSupplier(evt: any) {
        const target: DataTransfer = <DataTransfer>(evt.target);
        if (target.files.length !== 1) throw new Error('Cannot use multiple files');
        const reader: FileReader = new FileReader();
        reader.onload = async (e: any) => {
            const bstr: string = e.target.result;
            const wb: any = XLSX.read(bstr, { type: 'binary' });
            const wsname: string = wb.SheetNames[0];
            const ws: any = wb.Sheets[wsname];
            const data = XLSX.utils.sheet_to_json(ws);

            console.log('Datos Excel Proveedores:', data);
            if (confirm(`Se encontraron ${data.length} proveedores. ¿Deseas importarlos?`)) {
                let successCount = 0;
                let errorCount = 0;
                for (const row of data as any[]) {
                    try {
                        const newSupplier: Supplier = {
                            id: 'TEMP', // ID temporal
                            name: row['Nombre'] || row['Empresa'] || 'Sin Nombre',
                            email: row['Email'] || '',
                            phone: row['Telefono'] || '',
                            address: row['Direccion'] || ''
                        };
                        await this.supplierService.addSupplier(newSupplier);
                        successCount++;
                    } catch (error) {
                        console.error('Error importando proveedor row:', row, error);
                        errorCount++;
                    }
                }
                alert(`Importación finalizada.\nExitosos: ${successCount}\nFallidos: ${errorCount}`);
            }
        };
        reader.readAsBinaryString(target.files[0]);
    }

    downloadSupplierTemplate() {
        const data = [
            {
                Nombre: 'Proveedor Ejemplo S.A.',
                Email: 'contacto@proveedor.com',
                Telefono: '555-123-4567',
                Direccion: 'Av. Industrial 500, Ciudad'
            }
        ];
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Plantilla Proveedores");
        XLSX.writeFile(wb, "plantilla_proveedores_cassidi.xlsx");
    }

    async seedData() {
        if (!confirm('¿Seguro que quieres generar 5 proveedores y 10 productos de prueba?')) return;

        try {
            // 1. Crear Proveedores
            const suppliersData: Omit<Supplier, 'id'>[] = [
                { name: 'Distribuidora Ferretera Central', email: 'ventas@ferreteracentral.com', phone: '555-0101', address: 'Av. Central 123' },
                { name: 'Herramientas del Norte SA', email: 'contacto@hernorte.MX', phone: '818-0202', address: 'Parque Industrial Monterrey' },
                { name: 'Materiales El Constructor', email: 'pedidos@elconstructor.com', phone: '333-0303', address: 'Calle 5 de Mayo, Centro' },
                { name: 'Importadora Global de Acero', email: 'info@globalacero.com', phone: '555-0404', address: 'Puerto de Veracruz Bodega 4' },
                { name: 'Tornillos y Tuercas Express', email: 'ventas@tornillosexpress.com', phone: '555-0505', address: 'Colonia Doctores' }
            ];

            const supplierIds: string[] = [];

            console.log('Generando proveedores...');
            for (const s of suppliersData) {
                const ref = await this.supplierService.addSupplier(s as Supplier);
                supplierIds.push(ref.id);
            }

            // 2. Crear Productos
            const productsData: Omit<Product, 'id'>[] = [
                { name: 'Taladro Percutor 1/2" 600W', price: 1250.00, supplierPrice: 850.00, stock: 15, category: 'Herramientas', sku: 'TAL-600W', description: 'Taladro de uso rudo', image: 'https://placehold.co/300x200', supplierId: supplierIds[0] },
                { name: 'Juego de Desarmadores 10 pzas', price: 350.50, supplierPrice: 180.00, stock: 40, category: 'Herramientas', sku: 'DES-SET10', description: 'Puntas magnéticas', image: 'https://placehold.co/300x200', supplierId: supplierIds[0] },
                { name: 'Martillo de Uña Curva 16oz', price: 180.00, supplierPrice: 90.00, stock: 25, category: 'Herramientas', sku: 'MAR-16OZ', description: 'Mango de fibra de vidrio', image: 'https://placehold.co/300x200', supplierId: supplierIds[1] },
                { name: 'Cemento Gris Portland 50kg', price: 280.00, supplierPrice: 210.00, stock: 100, category: 'Construcción', sku: 'CEM-50KG', description: 'Norma CPO 40', image: 'https://placehold.co/300x200', supplierId: supplierIds[2] },
                { name: 'Varilla Corrugada 3/8"', price: 145.00, supplierPrice: 110.00, stock: 500, category: 'Construcción', sku: 'VAR-3/8', description: 'Grado 42', image: 'https://placehold.co/300x200', supplierId: supplierIds[2] },
                { name: 'Tubo PVC Hidráulico 2"', price: 85.00, supplierPrice: 45.00, stock: 60, category: 'Tubería', sku: 'PVC-2IN', description: 'Cédula 40', image: 'https://placehold.co/300x200', supplierId: supplierIds[3] },
                { name: 'Cople Cobre 1/2"', price: 12.00, supplierPrice: 5.50, stock: 200, category: 'Tubería', sku: 'COP-1/2', description: 'Conexión soldable', image: 'https://placehold.co/300x200', supplierId: supplierIds[3] },
                { name: 'Cable THW Calibre 12 Rojo', price: 18.00, supplierPrice: 9.50, stock: 1000, category: 'Eléctrico', sku: 'CAB-12R', description: 'Por metro', image: 'https://placehold.co/300x200', supplierId: supplierIds[1] },
                { name: 'Apagador Sencillo Modus', price: 45.00, supplierPrice: 22.00, stock: 80, category: 'Eléctrico', sku: 'APA-MOD', description: 'Color blanco', image: 'https://placehold.co/300x200', supplierId: supplierIds[1] },
                { name: 'Tornillo Tablaroca 1" (100pz)', price: 65.00, supplierPrice: 30.00, stock: 150, category: 'Tornillería', sku: 'TOR-TAB1', description: 'Fosfatado negro', image: 'https://placehold.co/300x200', supplierId: supplierIds[4] }
            ];

            console.log('Generando productos...');
            for (const p of productsData) {
                await this.productService.addProduct(p as Product);
            }

            alert('¡Datos de demostración generados con éxito!');
        } catch (error) {
            console.error(error);
            alert('Error generando datos: ' + error);
        }
    }

    async logout() {
        await this.auth.logout();
        this.router.navigate(['/login']);
    }
}
