import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, updateDoc, deleteDoc, doc, query, onSnapshot } from '@angular/fire/firestore';
import { Observable, tap } from 'rxjs';
import { Supplier } from '../models/supplier.model';

@Injectable({
    providedIn: 'root'
})
export class SupplierService {
    private firestore = inject(Firestore);

    constructor() { }

    getSuppliers(): Observable<Supplier[]> {
        const suppliersCollection = collection(this.firestore, 'suppliers');
        const q = query(suppliersCollection);

        return new Observable<Supplier[]>((observer) => {
            const unsubscribe = onSnapshot(q, (snapshot) => {
                const suppliers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Supplier));
                console.log('🔥 Firestore: Proveedores recibidos', suppliers.length);
                observer.next(suppliers);
            }, (error) => {
                console.error('🔥 Firestore Error:', error);
                observer.error(error);
            });
            return () => unsubscribe();
        });
    }

    addSupplier(supplier: Supplier): Promise<any> {
        const suppliersCollection = collection(this.firestore, 'suppliers');
        const { id, ...data } = supplier;
        return addDoc(suppliersCollection, data);
    }

    updateSupplier(supplier: Supplier): Promise<any> {
        const docRef = doc(this.firestore, `suppliers/${supplier.id}`);
        const { id, ...data } = supplier;
        return updateDoc(docRef, data as any);
    }

    deleteSupplier(id: string): Promise<any> {
        const docRef = doc(this.firestore, `suppliers/${id}`);
        return deleteDoc(docRef);
    }
}
