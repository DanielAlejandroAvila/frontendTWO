import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardProductoComponent } from '../../components/card-producto/card-producto.component';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CardProductoComponent],
  template: `
    <main class="main-container">
      <section class="hero">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <h2>Bienvenido a TechStore</h2>
          <p>Descubre los mejores productos de tecnología con ofertas increíbles</p>
          <button class="btn-hero">Ver Catálogo</button>
        </div>
      </section>

      <section class="productos-section">
        <div class="section-header">
          <h2>Productos Destacados</h2>
          <p class="section-subtitle">Elige entre nuestras mejores opciones</p>
        </div>

        <div class="productos-grid">
          <app-card-producto 
            *ngFor="let producto of productos" 
            [producto]="producto">
          </app-card-producto>
        </div>
      </section>

      <section class="ofertas-section" *ngIf="productosEnOferta.length > 0">
        <div class="section-header">
          <h2>🔥 Ofertas Especiales</h2>
          <p class="section-subtitle">No te pierdas nuestras promociones exclusivas</p>
        </div>

        <div class="ofertas-grid">
          <app-card-producto 
            *ngFor="let producto of productosEnOferta" 
            [producto]="producto">
          </app-card-producto>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .main-container {
      max-width: 1400px;
      margin: 0 auto;
      flex: 1;
    }

    .hero {
      position: relative;
      background-image: url('/images/banner-hero.jpg');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      color: white;
      padding: 80px 20px;
      text-align: center;
      margin-bottom: 60px;
      min-height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.85) 0%, rgba(118, 75, 162, 0.85) 100%);
    }

    .hero-content {
      position: relative;
      z-index: 1;
    }

    .hero-content h2 {
      font-size: 44px;
      margin-bottom: 15px;
      font-weight: 700;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }

    .hero-content p {
      font-size: 18px;
      margin-bottom: 25px;
      opacity: 0.95;
      text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
    }

    .btn-hero {
      padding: 14px 40px;
      font-size: 16px;
      background-color: white;
      color: #667eea;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 700;
      transition: all 0.3s ease;
    }

    .btn-hero:hover {
      transform: scale(1.05);
      box-shadow: 0 8px 16px rgba(0,0,0,0.2);
    }

    .productos-section,
    .ofertas-section {
      padding: 60px 20px;
      border-bottom: 1px solid #e0e0e0;
    }

    .ofertas-section {
      background-color: #fff8f0;
    }

    .section-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .section-header h2 {
      font-size: 36px;
      color: #2c3e50;
      margin-bottom: 10px;
      font-weight: 700;
    }

    .section-subtitle {
      font-size: 16px;
      color: #7f8c8d;
      margin: 0;
    }

    .productos-grid,
    .ofertas-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 25px;
    }

    /* Media Queries */
    @media (max-width: 1024px) {
      .productos-grid,
      .ofertas-grid {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 20px;
      }

      .section-header h2 {
        font-size: 32px;
      }

      .hero {
        padding: 60px 20px;
        min-height: 350px;
      }

      .hero-content h2 {
        font-size: 36px;
      }
    }

    @media (max-width: 768px) {
      .productos-grid,
      .ofertas-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }

      .productos-section,
      .ofertas-section {
        padding: 40px 15px;
      }

      .section-header h2 {
        font-size: 28px;
      }

      .hero {
        padding: 50px 15px;
        margin-bottom: 40px;
        min-height: 300px;
      }

      .hero-content h2 {
        font-size: 28px;
      }

      .hero-content p {
        font-size: 16px;
      }
    }

    @media (max-width: 480px) {
      .productos-grid,
      .ofertas-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .productos-section,
      .ofertas-section {
        padding: 25px 12px;
      }

      .section-header h2 {
        font-size: 24px;
      }

      .section-subtitle {
        font-size: 14px;
      }

      .hero {
        padding: 40px 12px;
        margin-bottom: 30px;
        min-height: 250px;
      }

      .hero-content h2 {
        font-size: 22px;
      }

      .hero-content p {
        font-size: 14px;
      }

      .btn-hero {
        padding: 12px 30px;
        font-size: 14px;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  productos: Producto[] = [];
  productosEnOferta: Producto[] = [];

  constructor(private productoService: ProductoService) {}

  ngOnInit() {
    this.productos = this.productoService.obtenerProductos();
    this.productosEnOferta = this.productoService.obtenerProductosEnOferta();
  }
}