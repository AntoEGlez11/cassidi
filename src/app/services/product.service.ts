import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private firestore = inject(Firestore);
    private productsCollection = collection(this.firestore, 'products');

    // Datos locales de respaldo/iniciales
    private mockProducts: Product[] = [
        {
            id: 1,
            name: 'Taladro Percutor Inalámbrico',
            price: 129.99,
            image: 'https://placehold.co/300x200/png?text=Taladro',
            category: 'Herramientas',
            description: 'Taladro de alto rendimiento con batería de larga duración.'
        },
        {
            id: 2,
            name: 'Juego de Destornilladores',
            price: 24.50,
            image: 'https://placehold.co/300x200/png?text=Destornilladores',
            category: 'Herramientas',
            description: 'Set de 10 piezas con puntas magnéticas.'
        },
        {
            id: 3,
            name: 'Pintura Blanca Mate 5L',
            price: 35.00,
            image: 'https://placehold.co/300x200/png?text=Pintura',
            category: 'Decoración',
            description: 'Pintura lavable de alta cobertura.'
        },
        {
            id: 4,
            name: 'Martillo de Carpintero',
            price: 15.75,
            image: 'https://placehold.co/300x200/png?text=Martillo',
            category: 'Herramientas',
            description: 'Mango ergonómico y cabeza de acero forjado.'
        }
    ];

    constructor() { }

    getProducts(): Observable<Product[]> {
        // Retorna un Observable de la colección 'products' en Firestore
        return collectionData(this.productsCollection, { idField: 'id' }) as Observable<Product[]>;
    }
}
