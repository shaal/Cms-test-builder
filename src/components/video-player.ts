import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('video-player')
export class VideoPlayer extends LitElement {
  @property({ type: String }) videoUrl = '';
  @property({ type: String }) posterUrl = '';
  @property({ type: String }) title = 'Video';
  @property({ type: Boolean }) autoplay = false;
  @property({ type: Boolean }) controls = true;
  @property({ type: Boolean }) loop = false;
  @property({ type: Boolean }) muted = false;

  @state() private isPlaying = false;

  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    .video-container {
      position: relative;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      background: #000;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    }

    .video-wrapper {
      position: relative;
      padding-bottom: 56.25%; /* 16:9 aspect ratio */
      height: 0;
      overflow: hidden;
    }

    video {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .play-button-overlay {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 80px;
      height: 80px;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s;
      z-index: 10;
    }

    .play-button-overlay:hover {
      transform: translate(-50%, -50%) scale(1.1);
      background: rgba(255, 255, 255, 1);
    }

    .play-button-overlay.hidden {
      opacity: 0;
      pointer-events: none;
    }

    .play-icon {
      width: 0;
      height: 0;
      border-left: 25px solid #667eea;
      border-top: 15px solid transparent;
      border-bottom: 15px solid transparent;
      margin-left: 5px;
    }

    .video-title {
      padding: 1rem;
      background: #1a1a1a;
      color: white;
      font-size: 1.125rem;
      font-weight: 600;
    }

    .no-video {
      padding: 4rem 2rem;
      text-align: center;
      color: #666;
      background: #f5f5f5;
    }

    @media (max-width: 768px) {
      .video-container {
        border-radius: 0;
      }

      .play-button-overlay {
        width: 60px;
        height: 60px;
      }

      .play-icon {
        border-left-width: 20px;
        border-top-width: 12px;
        border-bottom-width: 12px;
      }
    }
  `;

  private handlePlayClick() {
    const video = this.shadowRoot?.querySelector('video');
    if (video) {
      if (video.paused) {
        video.play();
        this.isPlaying = true;
      } else {
        video.pause();
        this.isPlaying = false;
      }
    }
  }

  private handleVideoPlay() {
    this.isPlaying = true;
  }

  private handleVideoPause() {
    this.isPlaying = false;
  }

  render() {
    if (!this.videoUrl) {
      return html`
        <div class="video-container">
          <div class="no-video">
            <p>No video URL provided. Please set the videoUrl property.</p>
          </div>
        </div>
      `;
    }

    return html`
      <div class="video-container">
        <div class="video-wrapper">
          <video
            src="${this.videoUrl}"
            poster="${this.posterUrl}"
            ?autoplay="${this.autoplay}"
            ?controls="${this.controls}"
            ?loop="${this.loop}"
            ?muted="${this.muted}"
            @play="${this.handleVideoPlay}"
            @pause="${this.handleVideoPause}"
          ></video>
          ${!this.controls
            ? html`
                <div
                  class="play-button-overlay ${this.isPlaying ? 'hidden' : ''}"
                  @click="${this.handlePlayClick}"
                >
                  <div class="play-icon"></div>
                </div>
              `
            : ''}
        </div>
        ${this.title
          ? html`<div class="video-title">${this.title}</div>`
          : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'video-player': VideoPlayer;
  }
}
