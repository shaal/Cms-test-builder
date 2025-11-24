import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('hero-component')
export class HeroComponent extends LitElement {
  @property({ type: String }) title = 'Welcome to Our Site';
  @property({ type: String }) subtitle = 'Build amazing experiences with Astro and Builder.io';
  @property({ type: String }) buttonText = 'Get Started';
  @property({ type: String }) buttonLink = '#';
  @property({ type: String }) backgroundImage = '';

  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    .hero {
      position: relative;
      min-height: 500px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4rem 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-align: center;
      overflow: hidden;
    }

    .hero.with-image {
      background-size: cover;
      background-position: center;
    }

    .hero.with-image::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
    }

    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 800px;
    }

    h1 {
      font-size: 3rem;
      margin: 0 0 1rem 0;
      font-weight: bold;
      line-height: 1.2;
    }

    p {
      font-size: 1.5rem;
      margin: 0 0 2rem 0;
      opacity: 0.95;
    }

    .cta-button {
      display: inline-block;
      padding: 1rem 2rem;
      background: white;
      color: #667eea;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 1.125rem;
      transition: transform 0.2s, box-shadow 0.2s;
      cursor: pointer;
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    }

    @media (max-width: 768px) {
      h1 {
        font-size: 2rem;
      }

      p {
        font-size: 1.125rem;
      }

      .hero {
        min-height: 400px;
        padding: 3rem 1.5rem;
      }
    }
  `;

  render() {
    const heroStyle = this.backgroundImage
      ? `background-image: url('${this.backgroundImage}');`
      : '';

    return html`
      <div
        class="hero ${this.backgroundImage ? 'with-image' : ''}"
        style="${heroStyle}"
      >
        <div class="hero-content">
          <h1>${this.title}</h1>
          <p>${this.subtitle}</p>
          <a href="${this.buttonLink}" class="cta-button">
            ${this.buttonText}
          </a>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hero-component': HeroComponent;
  }
}
