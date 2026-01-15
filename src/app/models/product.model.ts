export interface Product {
    id: number | string; // Permitir string para IDs de Firebase
    name: string;
    price: number; // Precio Público
    supplierPrice?: number; // Costo Proveedor
    stock?: number; // Cantidad en Inventario
    supplierId?: string; // ID del Proveedor
    sku?: string; // Código de producto
    image: string;
    category: string;
    description: string;
}
