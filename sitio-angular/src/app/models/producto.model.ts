export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  precioOriginal?: number;
  imagen: string;
  enOferta: boolean;
  categoria: string;
  rating: number;
}