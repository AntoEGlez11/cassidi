import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { Observable, BehaviorSubject, combineLatest, map } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
})
export class ProductListComponent implements OnInit {
  productService = inject(ProductService);

  // Fuente de datos
  private products$ = this.productService.getProducts();

  // Termino de búsqueda
  private searchTerm$ = new BehaviorSubject<string>('');

  // Productos filtrados
  filteredProducts$!: Observable<Product[]>;

  ngOnInit() {
    this.filteredProducts$ = combineLatest([
      this.products$,
      this.searchTerm$
    ]).pipe(
      map(([products, term]) => {
        const lowerTerm = term.toLowerCase();
        return products.filter(p => p.name.toLowerCase().includes(lowerTerm));
      })
    );
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm$.next(input.value);
  }
}
