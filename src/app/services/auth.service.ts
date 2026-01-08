import { Injectable, inject } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, user, User } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private auth: Auth = inject(Auth);

    // Observable del usuario actual (null si no logueado)
    user$: Observable<User | null> = user(this.auth);

    constructor() { }

    // Registro
    register(email: string, pass: string): Promise<any> {
        return createUserWithEmailAndPassword(this.auth, email, pass);
    }

    // Login
    login(email: string, pass: string): Promise<any> {
        return signInWithEmailAndPassword(this.auth, email, pass);
    }

    // Logout
    logout(): Promise<void> {
        return signOut(this.auth);
    }

    // Helper para obtener usuario actual síncrono (si ya cargó)
    get currentUser(): User | null {
        return this.auth.currentUser;
    }
}
