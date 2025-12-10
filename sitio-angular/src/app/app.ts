import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './pages/home/home.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeaderComponent, HomeComponent],
  template: `
    <div class="app-container">
      <app-header></app-header>
      <app-home></app-home>
      <footer class="footer">
        <div class="footer-content">
          <div class="footer-section">
            <h4>Sobre TechStore</h4>
            <p>Tu tienda de confianza para productos de tecnología de alta calidad.</p>
          </div>
          <div class="footer-section">
            <h4>Servicio al Cliente</h4>
            <ul>
              <li><a href="#">Contacto</a></li>
              <li><a href="#">Devoluciones</a></li>
              <li><a href="#">Envíos</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Síguenos</h4>
            <div class="social-links">
              <a href="#">Facebook</a>
              <a href="#">Twitter</a>
              <a href="#">Instagram</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2025 TechStore. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background-color: #f8f9fa;
    }

    .footer {
      background-color: #2c3e50;
      color: white;
      padding: 40px 20px 20px;
      margin-top: 40px;
    }

    .footer-content {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
      margin-bottom: 30px;
    }

    .footer-section h4 {
      margin-bottom: 15px;
      font-size: 16px;
      font-weight: 700;
    }

    .footer-section p {
      font-size: 14px;
      line-height: 1.6;
      opacity: 0.9;
      margin: 0;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
    }

    .footer-section li {
      margin-bottom: 8px;
    }

    .footer-section a {
      color: white;
      text-decoration: none;
      font-size: 14px;
      transition: opacity 0.3s ease;
    }

    .footer-section a:hover {
      opacity: 0.7;
    }

    .social-links {
      display: flex;
      gap: 15px;
    }

    .footer-bottom {
      border-top: 1px solid rgba(255,255,255,0.1);
      padding-top: 20px;
      text-align: center;
      font-size: 13px;
      opacity: 0.8;
    }

    @media (max-width: 768px) {
      .footer-content {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .footer {
        padding: 30px 15px 15px;
      }
    }

    @media (max-width: 480px) {
      .footer-content {
        gap: 15px;
      }

      .footer-section h4 {
        font-size: 14px;
      }

      .footer-section p {
        font-size: 12px;
      }

      .social-links {
        flex-direction: column;
        gap: 10px;
      }
    }
  `]
})
export class App {}
