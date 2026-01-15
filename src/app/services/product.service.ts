import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, updateDoc, deleteDoc, doc, query, onSnapshot } from '@angular/fire/firestore';
import { Observable, tap } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private firestore = inject(Firestore);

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
        const productsCollection = collection(this.firestore, 'products');
        const q = query(productsCollection);

        return new Observable<Product[]>((observer) => {
            const unsubscribe = onSnapshot(q, (snapshot) => {
                const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
                console.log('🔥 Firestore: Productos recibidos', products.length);
                observer.next(products);
            }, (error) => {
                console.error('🔥 Firestore Error:', error);
                observer.error(error);
            });
            return () => unsubscribe();
        });
    }

    addProduct(product: Product): Promise<any> {
        const productsCollection = collection(this.firestore, 'products');
        const { id, ...data } = product;
        return addDoc(productsCollection, data);
    }

    updateProduct(product: Product): Promise<any> {
        const productDoc = doc(this.firestore, `products/${product.id}`);
        const { id, ...data } = product;
        return updateDoc(productDoc, data as any);
    }

    deleteProduct(id: string): Promise<any> {
        const productDoc = doc(this.firestore, `products/${id}`);
        return deleteDoc(productDoc);
    }
}
