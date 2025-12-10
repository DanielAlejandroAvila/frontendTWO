import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="header-content">
        <div class="logo">
          <span class="logo-icon">🛍️</span>
          <h1 class="logo-text">TechStore</h1>
        </div>
        <nav class="nav">
          <a href="#" class="nav-link">Inicio</a>
          <a href="#" class="nav-link">Productos</a>
          <a href="#" class="nav-link">Ofertas</a>
          <a href="#" class="nav-link">Contacto</a>
        </nav>
        <div class="cart-icon">
          🛒 <span class="cart-count">0</span>
        </div>
      </div>
      <p class="subtitle">Los mejores productos de tecnología al mejor precio</p>
    </header>
  `,
  styles: [`
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-content {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .logo-icon {
      font-size: 32px;
    }

    .logo-text {
      font-size: 28px;
      font-weight: 700;
      margin: 0;
    }

    .nav {
      display: flex;
      gap: 25px;
    }

    .nav-link {
      color: white;
      text-decoration: none;
      font-weight: 500;
      transition: opacity 0.3s ease;
    }

    .nav-link:hover {
      opacity: 0.8;
    }

    .cart-icon {
      font-size: 24px;
      cursor: pointer;
      position: relative;
      transition: transform 0.3s ease;
    }

    .cart-icon:hover {
      transform: scale(1.1);
    }

    .cart-count {
      position: absolute;
      top: -8px;
      right: -8px;
      background-color: #ff6b6b;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: bold;
    }

    .subtitle {
      text-align: center;
      font-size: 14px;
      opacity: 0.9;
      margin: 15px 0 0 0;
      font-weight: 300;
    }

    /* Media Queries */
    @media (max-width: 768px) {
      .header {
        padding: 15px;
      }

      .header-content {
        flex-direction: column;
        gap: 15px;
      }

      .logo-icon {
        font-size: 28px;
      }

      .logo-text {
        font-size: 24px;
      }

      .nav {
        gap: 15px;
        order: 3;
        width: 100%;
        justify-content: center;
      }

      .nav-link {
        font-size: 14px;
      }

      .subtitle {
        font-size: 12px;
      }
    }

    @media (max-width: 480px) {
      .header {
        padding: 12px;
      }

      .logo-text {
        font-size: 20px;
      }

      .nav {
        gap: 10px;
      }

      .nav-link {
        font-size: 12px;
      }

      .cart-icon {
        font-size: 20px;
      }
    }
  `]
})
export class HeaderComponent {}