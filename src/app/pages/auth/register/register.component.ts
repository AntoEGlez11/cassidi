import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
    <div class="min-h-screen w-full flex bg-white font-sans">
        
        <!-- Left Side: Visual & Brand (Desktop Only) -->
        <div class="hidden lg:flex w-1/2 bg-amber-600 relative items-center justify-center overflow-hidden">
            <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-multiply"></div>
            <div class="absolute inset-0 bg-gradient-to-tr from-amber-900/80 to-transparent"></div>
            
            <div class="relative z-10 p-16 text-white max-w-2xl">
                <div class="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full backdrop-blur-sm mb-8">
                    <span class="text-white font-bold uppercase tracking-widest text-xs">Únete a la Red</span>
                </div>
                <h2 class="text-5xl font-black mb-6 leading-tight">Potencia tu obra con <span class="text-amber-200">logística de élite.</span></h2>
                
                <ul class="space-y-4 text-lg font-light text-amber-50">
                    <li class="flex items-center gap-3">
                        <svg class="w-6 h-6 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                        Precios mayoristas directos de fábrica.
                    </li>
                    <li class="flex items-center gap-3">
                        <svg class="w-6 h-6 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                        Crédito corporativo a 30 días.
                    </li>
                    <li class="flex items-center gap-3">
                        <svg class="w-6 h-6 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                        Soporte técnico dedicado 24/7.
                    </li>
                </ul>
            </div>
        </div>

        <!-- Right Side: Form -->
        <div class="w-full lg:w-1/2 flex items-center justify-center p-4 md:p-8 bg-gray-50">
            <div class="w-full max-w-md bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                
                <div class="text-center mb-8">
                    <h3 class="text-3xl font-black text-gray-900 mb-2">Crear Cuenta Comercial</h3>
                    <p class="text-gray-500">Comienza a cotizar y comprar en minutos.</p>
                </div>

                <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-5">
                    
                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-2">Correo Electrónico</label>
                        <input formControlName="email" type="email" 
                            class="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all font-medium"
                            placeholder="compras@tuempresa.com">
                    </div>

                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-2">Contraseña</label>
                        <input formControlName="password" type="password" 
                            class="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all font-medium"
                            placeholder="Mínimo 6 caracteres">
                    </div>
                    
                    <div class="flex items-start gap-2 text-sm text-gray-500">
                         <input type="checkbox" class="mt-1 rounded text-amber-600 focus:ring-amber-500 border-gray-300">
                         <span>Al registrarme, acepto los <a href="#" class="text-amber-600 font-bold hover:underline">Términos de Servicio</a> y la <a href="#" class="text-amber-600 font-bold hover:underline">Política de Privacidad</a> de Cassidi.</span>
                    </div>

                    <button type="submit" [disabled]="registerForm.invalid || isLoading"
                        class="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-amber-500/30 hover:scale-[1.01] transition-all duration-300 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed flex justify-center items-center gap-2">
                         <span *ngIf="isLoading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        {{ isLoading ? 'Procesando...' : 'Crear Cuenta Gratis' }}
                    </button>

                </form>

                <p class="text-center text-gray-500 text-sm mt-8">
                    ¿Ya eres cliente? 
                    <a routerLink="/login" class="text-amber-600 hover:text-amber-700 font-bold transition-colors">Iniciar sesión</a>
                </p>

            </div>
        </div>
    </div>
  `
})
export class RegisterComponent {
    private fb = inject(FormBuilder);
    private auth = inject(AuthService);
    private router = inject(Router);

    registerForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]]
    });

    isLoading = false;

    async onSubmit() {
        if (this.registerForm.valid) {
            this.isLoading = true;
            const { email, password } = this.registerForm.value;
            try {
                await this.auth.register(email!, password!);
                this.router.navigate(['/dashboard']);
            } catch (error) {
                console.error(error);
                alert('Error al registrar. Intenta nuevamente.');
            } finally {
                this.isLoading = false;
            }
        }
    }
}
