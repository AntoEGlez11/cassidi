import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-features',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section class="min-h-screen w-full bg-gray-50 text-gray-900 overflow-hidden relative selection:bg-amber-100 selection:text-amber-900 py-20 px-6">
        
        <!-- Living Background -->
        <div class="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] animate-pulse-slow z-0 pointer-events-none"></div>
        <div class="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[150px] animate-float-delayed z-0 pointer-events-none"></div>

        <div class="container mx-auto h-full relative z-10 max-w-6xl">
            
            <div class="mb-12">
                <span class="text-amber-600 font-bold uppercase tracking-widest text-xs block mb-2">Infraestructura</span>
                <h2 class="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none">
                    Poder <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">Industrial</span>.
                </h2>
            </div>

            <!-- Bento Grid -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[200px]">
                
                <!-- Card 1: Main Feature (Large 2x2) -->
                <div class="group md:col-span-2 md:row-span-2 bg-white rounded-3xl shadow-sm border border-gray-200 p-8 relative overflow-hidden hover:shadow-xl hover:border-amber-500/30 transition-all duration-500">
                    <div class="absolute inset-0 bg-gradient-to-br from-gray-50 to-white z-0"></div>
                    <div class="absolute right-0 bottom-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all duration-500"></div>
                    
                    <div class="relative z-10 h-full flex flex-col justify-between">
                        <div>
                             <div class="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            </div>
                            <h3 class="text-2xl font-bold mb-2 text-gray-900">Logística Global</h3>
                            <p class="text-gray-500 font-medium leading-relaxed max-w-sm">Nuestra red de distribución conecta 3 continentes, asegurando que tu material llegue a tiempo, sin importar la ubicación del proyecto.</p>
                        </div>

                        <!-- Abstract Map Visualization -->
                        <div class="mt-8 relative h-32 w-full border border-gray-100 bg-gray-50 rounded-xl overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                             <div class="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png')] bg-cover bg-center grayscale"></div>
                             
                             <!-- Animated Dots -->
                             <div class="absolute top-[30%] left-[20%] w-3 h-3 bg-amber-500 rounded-full animate-ping"></div>
                             <div class="absolute top-[30%] left-[20%] w-3 h-3 bg-amber-500 rounded-full"></div>
                             
                             <div class="absolute top-[40%] right-[30%] w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                             <div class="absolute bottom-[30%] left-[40%] w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                </div>

                <!-- Card 2: Catalog (Tall 1x2) -->
                <div class="group md:col-span-1 md:row-span-2 bg-gray-900 text-white rounded-3xl shadow-xl p-6 relative overflow-hidden hover:-translate-y-1 transition-transform duration-500">
                     <div class="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900"></div>
                     <!-- Decorative lines -->
                     <div class="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,rgba(255,255,255,0.1)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_75%,transparent_75%,transparent)] bg-[size:24px_24px]"></div>

                     <div class="relative z-10 h-full flex flex-col">
                        <div class="mb-auto">
                            <h3 class="text-xl font-bold mb-2 text-white">Catálogo Infinito</h3>
                            <p class="text-gray-400 text-sm">Más de 50,000 SKUs listos para envío inmediato.</p>
                        </div>
                        
                        <!-- Product List Visual -->
                        <div class="space-y-3 mt-6">
                            <div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 group-hover:bg-white/10 transition-colors">
                                <div class="w-8 h-8 rounded bg-gray-700"></div>
                                <div class="h-2 w-20 bg-gray-600 rounded"></div>
                            </div>
                            <div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 group-hover:bg-white/10 transition-colors delay-75">
                                <div class="w-8 h-8 rounded bg-gray-700"></div>
                                <div class="h-2 w-16 bg-gray-600 rounded"></div>
                            </div>
                            <div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 group-hover:bg-white/10 transition-colors delay-150">
                                <div class="w-8 h-8 rounded bg-gray-700"></div>
                                <div class="h-2 w-24 bg-gray-600 rounded"></div>
                            </div>
                             <div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 group-hover:bg-white/10 transition-colors delay-200 opacity-50">
                                <div class="w-8 h-8 rounded bg-gray-700"></div>
                                <div class="h-2 w-12 bg-gray-600 rounded"></div>
                            </div>
                        </div>

                         <button class="mt-6 w-full py-3 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold rounded-xl transition-colors text-sm">
                            Ver Todo
                        </button>
                     </div>
                </div>

                <!-- Card 3: Quality (Medium 1x1) -->
                <div class="group bg-white rounded-3xl shadow-sm border border-gray-200 p-6 flex flex-col justify-center relative overflow-hidden hover:border-amber-500/50 transition-colors">
                    <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg class="w-24 h-24 text-amber-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
                    </div>
                    <div class="relative z-10">
                        <h3 class="text-4xl font-black text-gray-900 mb-1">ISO</h3>
                        <p class="text-amber-600 font-bold text-lg mb-2">9001:2015</p>
                        <p class="text-gray-500 text-xs font-medium">Calidad certificada en cada lote.</p>
                    </div>
                </div>

                <!-- Card 4: Support (Medium 1x1) -->
                <div class="group bg-gradient-to-br from-blue-50 to-white rounded-3xl shadow-sm border border-blue-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                     <div class="flex justify-between items-start">
                         <div class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                         </div>
                         <span class="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">Online</span>
                     </div>
                     <div>
                         <h3 class="text-lg font-bold text-gray-900">Soporte 24/7</h3>
                         <p class="text-gray-500 text-xs mt-1">Ingenieros listos para ayudarte.</p>
                     </div>
                </div>

                <!-- Card 5: Credit (Wide 2x1) -->
                 <div class="group md:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-200 p-6 flex items-center justify-between relative overflow-hidden hover:shadow-lg transition-all">
                    <div class="relative z-10 max-w-xs">
                        <h3 class="text-xl font-bold text-gray-900 mb-2">Crédito a tu Medida</h3>
                        <p class="text-gray-500 text-sm">Hasta $5M MXN en línea de crédito revolvente para corporativos.</p>
                    </div>
                    <div class="relative z-10 bg-gray-900 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-xl group-hover:scale-105 transition-transform cursor-pointer">
                        Solicitar Ahora
                    </div>
                     <!-- Decal -->
                    <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-gray-100 rounded-full z-0 group-hover:scale-150 transition-transform duration-700"></div>
                </div>

                <!-- Card 6: Time (Wide 2x1) -->
                <div class="group md:col-span-2 bg-amber-500 rounded-3xl shadow-lg border border-amber-400 p-6 flex flex-col md:flex-row items-center justify-between relative overflow-hidden text-white">
                    <div class="relative z-10 flex items-center gap-4">
                        <div class="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <div>
                            <h3 class="text-2xl font-black">Entrega Express</h3>
                            <p class="text-amber-100 font-medium">Menos de 24 horas en zonas industriales.</p>
                        </div>
                    </div>
                    <!-- Decorative tire track or movement lines -->
                    <div class="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
                </div>

            </div>
        </div>
    </section>
  `
})
export class FeaturesComponent { }
