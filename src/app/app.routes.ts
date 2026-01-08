import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProductListComponent } from './components/product-list/product-list';
import { FeaturesComponent } from './pages/features/features.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'catalog', component: ProductListComponent },
    { path: 'features', component: FeaturesComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'contact', component: ContactComponent },

    { path: '**', redirectTo: '' }
];
