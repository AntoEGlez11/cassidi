import { Component } from '@angular/core';

@Component({
    selector: 'app-features',
    standalone: true,
    template: `
    <section class="h-screen w-full flex items-center justify-center bg-white text-gray-900 overflow-hidden">
        <div class="container mx-auto px-6 h-full flex flex-col justify-center pt-16">
            
            <div class="text-center max-w-3xl mx-auto mb-8 md:mb-12">
                <span class="text-amber-600 font-bold uppercase tracking-widest text-sm block mb-2">Por qué elegirnos</span>
                <h2 class="text-3xl md:text-5xl font-black mb-3 text-gray-900 tracking-tight">Confianza y <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">Calidad</span>.</h2>
                <p class="text-gray-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">Optimizamos la cadena de suministro para que tu obra nunca se detenga.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                <!-- Feature 1 -->
                <div class="group bg-gray-50 p-6 md:p-8 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center h-full justify-center">
                    <div class="w-14 h-14 bg-white text-amber-600 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <h3 class="text-lg md:text-xl font-bold mb-2">Calidad ISO</h3>
                    <p class="text-gray-500 text-xs md:text-sm">Pruebas rigurosas. Cumplimos normas internacionales ISO y ASTM en cada pieza.</p>
                </div>

                <!-- Feature 2 -->
                <div class="group bg-gray-50 p-6 md:p-8 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center h-full justify-center">
                    <div class="w-14 h-14 bg-white text-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                        </svg>
                    </div>
                    <h3 class="text-lg md:text-xl font-bold mb-2">Logística Veloz</h3>
                    <p class="text-gray-500 text-xs md:text-sm">Envíos express en menos de 24 horas a zonas de cobertura. Tu obra no para.</p>
                </div>

                <!-- Feature 3 -->
                <div class="group bg-gray-50 p-6 md:p-8 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center h-full justify-center">
                    <div class="w-14 h-14 bg-white text-purple-600 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <h3 class="text-lg md:text-xl font-bold mb-2">Precio Mayorista</h3>
                    <p class="text-gray-500 text-xs md:text-sm">Precios de fábrica y cuentas corporativas con crédito para grandes volúmenes.</p>
                </div>
            </div>
        </div>
    </section>
  `
})
export class FeaturesComponent { }
