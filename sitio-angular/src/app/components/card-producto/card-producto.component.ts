import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-card-producto',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="card-producto">
      <div class="imagen-container">
        <img 
          [src]="producto.imagen" 
          [alt]="producto.nombre"
          class="producto-imagen"
          loading="lazy">
        
        <div *ngIf="producto.enOferta" class="badge-oferta">
          <span class="badge-icon">🔥</span>
          <span class="badge-text">OFERTA</span>
        </div>

        <div class="overlay-compra">
          <button class="btn-rapido">Compra Rápida</button>
        </div>
      </div>

      <div class="contenido">
        <p class="categoria">{{ producto.categoria }}</p>
        <h3 class="titulo">{{ producto.nombre }}</h3>
        <p class="descripcion">{{ producto.descripcion }}</p>

        <div class="rating">
          <span class="stars">⭐</span>
          <span class="rating-number">{{ producto.rating }}</span>
        </div>

        <div class="precios">
          <span *ngIf="producto.precioOriginal" class="precio-original">
            \${{ producto.precioOriginal }}
          </span>
          <span class="precio-actual">\${{ producto.precio }}</span>
          <span *ngIf="producto.precioOriginal" class="descuento">
            -{{ calcularDescuento() }}%
          </span>
        </div>

        <button class="btn-agregar">
          🛒 Agregar al carrito
        </button>
      </div>
    </article>
  `,
  styles: [`
    .card-producto {
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      background-color: white;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .card-producto:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 24px rgba(0,0,0,0.15);
      border-color: #667eea;
    }

    .imagen-container {
      position: relative;
      width: 100%;
      height: 220px;
      overflow: hidden;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    }

    .producto-imagen {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }

    .card-producto:hover .producto-imagen {
      transform: scale(1.08);
    }

    .badge-oferta {
      position: absolute;
      top: 12px;
      right: 12px;
      background: linear-gradient(135deg, #ff6b6b 0%, #ff5252 100%);
      color: white;
      padding: 8px 12px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 12px;
      display: flex;
      gap: 6px;
      align-items: center;
      box-shadow: 0 4px 8px rgba(255, 107, 107, 0.3);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    .badge-icon {
      font-size: 14px;
    }

    .overlay-compra {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 0;
      background: rgba(102, 126, 234, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: height 0.3s ease;
      overflow: hidden;
    }

    .card-producto:hover .overlay-compra {
      height: 60px;
    }

    .btn-rapido {
      background-color: white;
      color: #667eea;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-rapido:hover {
      background-color: #f0f4ff;
      transform: scale(1.05);
    }

    .contenido {
      padding: 18px;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .categoria {
      font-size: 11px;
      color: #667eea;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0;
    }

    .titulo {
      font-size: 16px;
      color: #2c3e50;
      margin: 0;
      font-weight: 700;
      line-height: 1.4;
    }

    .descripcion {
      font-size: 13px;
      color: #7f8c8d;
      margin: 0;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .rating {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
    }

    .stars {
      font-size: 14px;
    }

    .rating-number {
      color: #f39c12;
      font-weight: 600;
    }

    .precios {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 8px 0;
    }

    .precio-original {
      font-size: 13px;
      color: #95a5a6;
      text-decoration: line-through;
    }

    .precio-actual {
      font-size: 22px;
      color: #27ae60;
      font-weight: 700;
    }

    .descuento {
      background-color: #fff3cd;
      color: #f39c12;
      padding: 3px 6px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
    }

    .btn-agregar {
      width: 100%;
      padding: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.3s ease;
      margin-top: auto;
    }

    .btn-agregar:hover {
      transform: scale(1.02);
      box-shadow: 0 6px 12px rgba(102, 126, 234, 0.4);
    }

    .btn-agregar:active {
      transform: scale(0.98);
    }

    /* Media Queries */
    @media (max-width: 768px) {
      .imagen-container {
        height: 180px;
      }

      .titulo {
        font-size: 15px;
      }

      .precio-actual {
        font-size: 20px;
      }

      .contenido {
        padding: 15px;
        gap: 8px;
      }
    }

    @media (max-width: 480px) {
      .imagen-container {
        height: 150px;
      }

      .titulo {
        font-size: 14px;
      }

      .descripcion {
        font-size: 12px;
      }

      .precio-actual {
        font-size: 18px;
      }

      .btn-agregar {
        padding: 10px;
        font-size: 13px;
      }

      .contenido {
        padding: 12px;
      }

      .overlay-compra {
        display: none;
      }
    }
  `]
})
export class CardProductoComponent {
  @Input() producto!: Producto;

  calcularDescuento(): number {
    if (!this.producto.precioOriginal) return 0;
    const descuento = ((this.producto.precioOriginal - this.producto.precio) / this.producto.precioOriginal) * 100;
    return Math.round(descuento);
  }
}