import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50 pt-24 px-6 pb-24 flex flex-col items-center">
      
      <div class="max-w-4xl w-full">
        <!-- Header -->
        <div class="text-center mb-16">
          <span class="text-amber-600 font-bold uppercase tracking-widest text-sm block mb-2">Hablemos</span>
          <h1 class="text-4xl md:text-5xl font-black text-gray-900 mb-6">Contacta a un <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">Experto</span>.</h1>
          <p class="text-gray-500 text-lg max-w-2xl mx-auto">¿Tienes un proyecto grande? ¿Necesitas especificaciones técnicas? Estamos aquí para resolver tus dudas.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 text-gray-900">
           
           <!-- Info -->
           <div class="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100">
              <h3 class="text-2xl font-bold mb-6">Información Directa</h3>
              
              <div class="space-y-6">
                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <p class="font-bold">Teléfono / WhatsApp</p>
                    <p class="text-gray-500">+52 (55) 1234-5678</p>
                    <p class="text-sm text-gray-400">Lun-Vie 9am - 6pm</p>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <p class="font-bold">Ventas Corporativas</p>
                    <p class="text-gray-500">ventas@cassidi.mx</p>
                  </div>
                </div>

                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <p class="font-bold">Oficinas Centrales</p>
                    <p class="text-gray-500">Av. Industrial 500, Parque Logístico II</p>
                    <p class="text-gray-500">Querétaro, QRO. México</p>
                  </div>
                </div>
              </div>
           </div>

           <!-- Form -->
           <div class="bg-gray-800 p-6 md:p-8 rounded-3xl shadow-2xl text-white relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full -mr-8 -mt-8"></div>
              
              <h3 class="text-2xl font-bold mb-6 relative z-10">Envíanos un mensaje</h3>
              <form class="space-y-4 relative z-10">
                <div>
                  <label class="block text-sm text-gray-400 mb-1">Nombre</label>
                  <input type="text" class="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all">
                </div>
                <div>
                  <label class="block text-sm text-gray-400 mb-1">Correo</label>
                  <input type="email" class="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all">
                </div>
                <div>
                  <label class="block text-sm text-gray-400 mb-1">Mensaje en que podemos ayudarte</label>
                  <textarea rows="4" class="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"></textarea>
                </div>
                <button class="w-full bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold py-3 rounded-xl transition-all shadow-lg shadow-amber-500/20">
                  Enviar Solicitud
                </button>
              </form>
           </div>

        </div>

        <!-- FAQ Section -->
        <div class="mt-24 max-w-3xl mx-auto">
            <h2 class="text-3xl font-bold text-center mb-10 text-gray-900">Preguntas Frecuentes</h2>
            
            <div class="space-y-4">
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                    <h4 class="font-bold text-lg text-gray-900 mb-2">¿Tienen cobertura en todo México?</h4>
                    <p class="text-gray-500 text-sm leading-relaxed">Sí, contamos con centros de distribución en Monterrey, CDMX y Guadalajara, lo que nos permite entregar en menos de 48 horas a las principales zonas industriales.</p>
                </div>

                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                    <h4 class="font-bold text-lg text-gray-900 mb-2">¿Cómo solicito una línea de crédito?</h4>
                    <p class="text-gray-500 text-sm leading-relaxed">Para compras recurrentes superiores a $50,000 MXN mensuales, contacta a ventas corporativas. El proceso de aprobación toma de 3 a 5 días hábiles.</p>
                </div>

                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                    <h4 class="font-bold text-lg text-gray-900 mb-2">¿Emiten certificados de calidad por lote?</h4>
                    <p class="text-gray-500 text-sm leading-relaxed">Absolutamente. Cada envío incluye certificados metalúrgicos y dimensionales digitales accesibles desde tu Dashboard.</p>
                </div>
            </div>
        </div>

      </div>
    </div>
  `
})
export class ContactComponent { }
