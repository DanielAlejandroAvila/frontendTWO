import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Laptop Gaming',
      descripcion: 'Laptop de alto rendimiento para gaming',
      precio: 999.99,
      precioOriginal: 1299.99,
      imagen: '/images/products/laptop-gaming.jpg',
      enOferta: true,
      categoria: 'Electrónica',
      rating: 4.8
    },
    {
      id: 2,
      nombre: 'Mouse Inalámbrico',
      descripcion: 'Mouse ergonómico con batería de larga duración',
      precio: 29.99,
      imagen: '/images/products/mouse-inalambrico.jpg',
      enOferta: false,
      categoria: 'Accesorios',
      rating: 4.5
    },
    {
      id: 3,
      nombre: 'Teclado Mecánico RGB',
      descripcion: 'Teclado mecánico con iluminación RGB personalizable',
      precio: 99.99,
      precioOriginal: 149.99,
      imagen: '/images/products/teclado-mecanico-rgb.jpg',
      enOferta: true,
      categoria: 'Accesorios',
      rating: 4.9
    },
    {
      id: 4,
      nombre: 'Monitor 4K',
      descripcion: 'Monitor 4K de 27 pulgadas con panel IPS',
      precio: 399.99,
      imagen: '/images/products/monitor-4k.jpg',
      enOferta: false,
      categoria: 'Monitores',
      rating: 4.7
    },
    {
      id: 5,
      nombre: 'Auriculares Bluetooth',
      descripcion: 'Auriculares inalámbricos con cancelación de ruido',
      precio: 149.99,
      precioOriginal: 199.99,
      imagen: '/images/products/auriculares-bluetooth.jpg',
      enOferta: true,
      categoria: 'Audio',
      rating: 4.6
    },
    {
      id: 6,
      nombre: 'Webcam Full HD',
      descripcion: 'Cámara web 1080p con micrófono estéreo',
      precio: 59.99,
      imagen: '/images/products/webcam-full-hd.jpg',
      enOferta: false,
      categoria: 'Accesorios',
      rating: 4.4
    }
  ];

  obtenerProductos(): Producto[] {
    return this.productos;
  }

  obtenerProductoPorId(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }

  obtenerProductosEnOferta(): Producto[] {
    return this.productos.filter(p => p.enOferta);
  }
}