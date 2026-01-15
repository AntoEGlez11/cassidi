import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
    <div class="min-h-screen w-full flex bg-white font-sans">
        
        <!-- Left Side: Visual & Brand (Desktop Only) -->
        <div class="hidden lg:flex w-1/2 bg-gray-900 relative items-center justify-center overflow-hidden">
            <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
            
            <div class="relative z-10 p-16 text-white max-w-2xl">
                <div class="inline-block px-4 py-1.5 bg-yellow-500/20 border border-yellow-500/30 rounded-full backdrop-blur-sm mb-8">
                    <span class="text-yellow-400 font-bold uppercase tracking-widest text-xs">Exclusivo para Profesionales</span>
                </div>
                <h2 class="text-5xl font-black mb-6 leading-tight">Construyendo el futuro, <span class="text-yellow-500">pieza por pieza.</span></h2>
                <p class="text-gray-300 text-lg mb-12 font-light">"Cassidi ha transformado nuestra cadena de suministro. La disponibilidad inmediata y la calidad certificada son incomparables."</p>
                
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 bg-gray-700 rounded-full overflow-hidden border-2 border-yellow-500">
                        <img src="https://randomuser.me/api/portraits/men/32.jpg" class="w-full h-full object-cover">
                    </div>
                    <div>
                        <p class="font-bold text-white">Ing. Roberto Méndez</p>
                        <p class="text-gray-400 text-sm">Director de Proyectos, Constructora Axis</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Side: Form -->
        <div class="w-full lg:w-1/2 flex items-center justify-center p-4 md:p-8 bg-gray-50">
            <div class="w-full max-w-md bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                
                <div class="text-center mb-10">
                    <h3 class="text-3xl font-black text-gray-900 mb-2">Bienvenido de nuevo</h3>
                    <p class="text-gray-500">Ingresa tus credenciales para acceder al panel.</p>
                </div>

                <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
                    
                    <!-- Mensaje de Error Visible -->
                    <div *ngIf="errorMessage" class="bg-red-50 border-l-4 border-red-500 p-4 mb-4 rounded-r shadow-sm">
                        <div class="flex">
                            <div class="flex-shrink-0">
                                <svg class="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                                </svg>
                            </div>
                            <div class="ml-3">
                                <p class="text-sm text-red-700 font-medium">
                                    {{ errorMessage }}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label class="block text-sm font-bold text-gray-700 mb-2">Correo Corporativo</label>
                        <div class="relative group">
                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg class="h-5 w-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                            </div>
                            <input formControlName="email" type="email" 
                                class="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all font-medium"
                                placeholder="tu@empresa.com">
                        </div>
                    </div>

                    <div>
                        <div class="flex justify-between items-center mb-2">
                             <label class="block text-sm font-bold text-gray-700">Contraseña</label>
                             <a href="#" class="text-xs text-amber-600 hover:text-amber-700 font-bold">¿Olvidaste tu contraseña?</a>
                        </div>
                        <div class="relative group">
                             <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg class="h-5 w-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            </div>
                            <input formControlName="password" type="password" 
                                class="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all font-medium"
                                placeholder="••••••••">
                        </div>
                    </div>

                    <button type="submit" [disabled]="loginForm.invalid || isLoading"
                        class="w-full bg-gray-900 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-amber-500 hover:shadow-amber-500/30 hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:translate-y-0 disabled:cursor-not-allowed flex justify-center items-center gap-2">
                        <span *ngIf="isLoading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        {{ isLoading ? 'Verificando...' : 'Iniciar Sesión Segura' }}
                    </button>
                    
                    <div class="relative flex py-4 items-center">
                        <div class="flex-grow border-t border-gray-200"></div>
                        <span class="flex-shrink-0 mx-4 text-gray-400 text-xs uppercase font-bold tracking-wider">O continúa con</span>
                        <div class="flex-grow border-t border-gray-200"></div>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <button type="button" class="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-semibold text-gray-700 text-sm">
                            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg> 
                            Google
                        </button>
                         <button type="button" class="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-semibold text-gray-700 text-sm">
                             <svg class="w-5 h-5 text-[#0077b5]" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                             LinkedIn
                        </button>
                    </div>

                </form>

                <p class="text-center text-gray-500 text-sm mt-8">
                    ¿Aún no tienes cuenta? 
                    <a routerLink="/register" class="text-amber-600 hover:text-amber-700 font-bold transition-colors">Solicitar Registro</a>
                </p>

            </div>
        </div>
    </div>
  `
})
export class LoginComponent {
    private fb = inject(FormBuilder);
    private auth = inject(AuthService);
    private router = inject(Router);

    loginForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]]
    });

    isLoading = false;
    errorMessage: string | null = null;

    async onSubmit() {
        if (this.loginForm.valid) {
            this.isLoading = true;
            this.errorMessage = null; // Limpiar errores previos
            const { email, password } = this.loginForm.value;
            try {
                await this.auth.login(email!, password!);
                this.router.navigate(['/dashboard']);
            } catch (error: any) {
                console.error(error);

                // Mapeo básico de errores de Firebase
                if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                    this.errorMessage = 'Credenciales incorrectas. Verifica tu correo y contraseña.';
                } else if (error.code === 'auth/too-many-requests') {
                    this.errorMessage = 'Demasiados intentos fallidos. Intenta más tarde.';
                } else {
                    this.errorMessage = 'Error al iniciar sesión: ' + (error.code || error.message);
                }

            } finally {
                this.isLoading = false;
            }
        }
    }
}
