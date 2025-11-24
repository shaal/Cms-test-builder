import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

interface NavLink {
  text: string;
  url: string;
}

@customElement('header-component')
export class HeaderComponent extends LitElement {
  @property({ type: String }) siteName = 'My Site';
  @property({ type: String }) logo = '';
  @property({ type: Array }) navLinks: NavLink[] = [
    { text: 'Home', url: '/' },
    { text: 'Page 2', url: '/page2' },
  ];

  @state() private mobileMenuOpen = false;

  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    header {
      background: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .header-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo-section {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .logo {
      height: 40px;
      width: auto;
    }

    .site-name {
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
      text-decoration: none;
    }

    nav {
      display: flex;
      gap: 2rem;
    }

    nav a {
      color: #555;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s;
    }

    nav a:hover {
      color: #667eea;
    }

    .mobile-menu-button {
      display: none;
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0.5rem;
      color: #333;
    }

    .mobile-nav {
      display: none;
    }

    @media (max-width: 768px) {
      nav {
        display: none;
      }

      .mobile-menu-button {
        display: block;
      }

      .mobile-nav {
        display: block;
        position: fixed;
        top: 72px;
        left: 0;
        right: 0;
        background: white;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        padding: 1rem;
        transform: translateY(-100%);
        opacity: 0;
        transition: transform 0.3s, opacity 0.3s;
        pointer-events: none;
      }

      .mobile-nav.open {
        transform: translateY(0);
        opacity: 1;
        pointer-events: auto;
      }

      .mobile-nav a {
        display: block;
        padding: 1rem;
        color: #555;
        text-decoration: none;
        font-weight: 500;
        border-bottom: 1px solid #eee;
      }

      .mobile-nav a:hover {
        background: #f5f5f5;
        color: #667eea;
      }
    }
  `;

  private toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  render() {
    return html`
      <header>
        <div class="header-container">
          <div class="logo-section">
            ${this.logo
              ? html`<img src="${this.logo}" alt="${this.siteName}" class="logo" />`
              : ''}
            <a href="/" class="site-name">${this.siteName}</a>
          </div>

          <nav>
            ${this.navLinks.map(
              (link) => html`<a href="${link.url}">${link.text}</a>`
            )}
          </nav>

          <button
            class="mobile-menu-button"
            @click="${this.toggleMobileMenu}"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        <div class="mobile-nav ${this.mobileMenuOpen ? 'open' : ''}">
          ${this.navLinks.map(
            (link) =>
              html`<a href="${link.url}" @click="${this.toggleMobileMenu}"
                >${link.text}</a
              >`
          )}
        </div>
      </header>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'header-component': HeaderComponent;
  }
}
