import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

interface FooterLink {
  text: string;
  url: string;
}

interface SocialLink {
  platform: string;
  url: string;
}

@customElement('footer-component')
export class FooterComponent extends LitElement {
  @property({ type: String }) companyName = 'My Company';
  @property({ type: String }) copyrightText = '© 2024 All rights reserved';
  @property({ type: Array }) links: FooterLink[] = [
    { text: 'Privacy Policy', url: '/privacy' },
    { text: 'Terms of Service', url: '/terms' },
    { text: 'Contact', url: '/contact' },
  ];
  @property({ type: Array }) socialLinks: SocialLink[] = [];

  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    footer {
      background: #1a1a1a;
      color: white;
      padding: 3rem 2rem 1.5rem;
      margin-top: auto;
    }

    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer-section h3 {
      margin: 0 0 1rem 0;
      font-size: 1.25rem;
    }

    .footer-links {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .footer-links a {
      color: #aaa;
      text-decoration: none;
      transition: color 0.2s;
    }

    .footer-links a:hover {
      color: #667eea;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }

    .social-links a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: #333;
      border-radius: 50%;
      color: white;
      text-decoration: none;
      transition: all 0.2s;
    }

    .social-links a:hover {
      background: #667eea;
      transform: translateY(-2px);
    }

    .footer-bottom {
      padding-top: 2rem;
      border-top: 1px solid #333;
      text-align: center;
      color: #888;
    }

    @media (max-width: 768px) {
      footer {
        padding: 2rem 1.5rem 1rem;
      }

      .footer-content {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }
  `;

  private getSocialIcon(platform: string) {
    const icons: Record<string, string> = {
      twitter: '𝕏',
      facebook: 'f',
      instagram: '📷',
      linkedin: 'in',
      github: 'gh',
      youtube: '▶',
    };
    return icons[platform.toLowerCase()] || platform.charAt(0).toUpperCase();
  }

  render() {
    return html`
      <footer>
        <div class="footer-container">
          <div class="footer-content">
            <div class="footer-section">
              <h3>${this.companyName}</h3>
              <p>Built with Astro, Builder.io, and Lit</p>
              ${this.socialLinks.length > 0
                ? html`
                    <div class="social-links">
                      ${this.socialLinks.map(
                        (social) => html`
                          <a
                            href="${social.url}"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="${social.platform}"
                          >
                            ${this.getSocialIcon(social.platform)}
                          </a>
                        `
                      )}
                    </div>
                  `
                : ''}
            </div>

            ${this.links.length > 0
              ? html`
                  <div class="footer-section">
                    <h3>Links</h3>
                    <div class="footer-links">
                      ${this.links.map(
                        (link) => html`<a href="${link.url}">${link.text}</a>`
                      )}
                    </div>
                  </div>
                `
              : ''}
          </div>

          <div class="footer-bottom">
            <p>${this.copyrightText}</p>
          </div>
        </div>
      </footer>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'footer-component': FooterComponent;
  }
}
