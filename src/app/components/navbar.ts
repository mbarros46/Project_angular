import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar glass-panel">
      <div class="nav-container">
        <a routerLink="/" class="logo-link">
          <div class="logo">
            <span class="icon-span brand-icon">account_balance_wallet</span>
            <span class="brand-text">Zen<span>Tracker</span></span>
          </div>
        </a>
        
        <div class="nav-links">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
            <span class="icon-span">dashboard</span>
            <span>Dashboard</span>
          </a>
          <a routerLink="/analytics" routerLinkActive="active" class="nav-item">
            <span class="icon-span">query_stats</span>
            <span>Análise</span>
          </a>
          <a routerLink="/sandbox" routerLinkActive="active" class="nav-item">
            <span class="icon-span">biotech</span>
            <span>Laboratório</span>
          </a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      margin: 20px auto;
      max-width: 1200px;
      width: calc(100% - 40px);
      padding: 12px 24px;
      border-radius: var(--radius-md);
      position: sticky;
      top: 20px;
      z-index: 1000;
    }

    .nav-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo-link {
      text-decoration: none;
      color: inherit;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-icon {
      color: var(--primary);
      background: var(--primary-glow);
      padding: 6px;
      border-radius: var(--radius-sm);
    }

    .brand-text {
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 800;
      color: var(--text-main);
      letter-spacing: -0.03em;
    }

    .brand-text span {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .nav-links {
      display: flex;
      gap: 12px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: var(--radius-sm);
      color: var(--text-muted);
      text-decoration: none;
      font-family: var(--font-display);
      font-weight: 500;
      font-size: 0.95rem;
      transition: all var(--transition-fast);
    }

    .nav-item .icon-span {
      font-size: 20px;
    }

    .nav-item:hover {
      color: var(--text-main);
      background: rgba(255, 255, 255, 0.04);
    }

    .nav-item.active {
      color: #ffffff;
      background: var(--primary-glow);
      box-shadow: inset 0 0 0 1px var(--border-glass-focus);
    }

    @media (max-width: 768px) {
      .navbar {
        top: 10px;
        margin: 10px auto;
        padding: 10px 16px;
      }
      .brand-text {
        display: none;
      }
      .nav-links {
        gap: 4px;
        width: 100%;
        justify-content: space-around;
      }
      .nav-item span:not(.icon-span) {
        display: none;
      }
      .nav-item {
        padding: 8px;
      }
    }
  `]
})
export class NavbarComponent {}
