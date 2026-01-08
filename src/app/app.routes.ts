import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProductList } from './components/product-list/product-list';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'catalog', component: ProductList },
    { path: '**', redirectTo: '' }
];
