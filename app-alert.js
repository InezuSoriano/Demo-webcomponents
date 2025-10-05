// app-alert.js
// Componente <app-alert> – Web Component con Shadow DOM abierto y estilos encapsulados

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      display: block;
      font-family: system-ui, sans-serif;
    }
    .alert {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 4px;
      padding: 0.75rem 1rem;
      margin: 0.5rem 0;
      color: #fff;
      opacity: 1;
      transition: opacity 0.4s ease, transform 0.3s ease;
    }
    .alert.hidden {
      opacity: 0;
      transform: translateY(-10px);
      pointer-events: none;
    }
    button.close {
      background: none;
      border: none;
      color: inherit;
      font-size: 1.2rem;
      cursor: pointer;
    }
    /* Tipos de alerta */
    .success { background: #2e7d32; }
    .info { background: #0288d1; }
    .warning { background: #ed6c02; }
    .error { background: #c62828; }
    svg {
      width: 1rem;
      height: 1rem;
      margin-right: .5rem;
      fill: currentColor;
    }
    .content {
      display: flex;
      align-items: center;
      gap: .5rem;
      flex-grow: 1;
    }
  </style>

  <div class="alert" role="alert" aria-live="polite">
    <div class="content">
      <svg class="icon" viewBox="0 0 24 24"></svg>
      <span class="message"></span>
    </div>
    <button class="close" aria-label="Cerrar">×</button>
  </div>
`;

export class AppAlert extends HTMLElement {
  static get observedAttributes() {
    return ['type', 'message', 'open'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
    this.$alert = this.shadowRoot.querySelector('.alert');
    this.$message = this.shadowRoot.querySelector('.message');
    this.$icon = this.shadowRoot.querySelector('.icon');
    this.$button = this.shadowRoot.querySelector('.close');
    this._onClose = this._onClose.bind(this);
  }

  connectedCallback() {
    this.$button.addEventListener('click', this._onClose);
    this._render();
  }

  disconnectedCallback() {
    this.$button.removeEventListener('click', this._onClose);
  }

  attributeChangedCallback() {
    this._render();
  }

  _render() {
    const type = this.getAttribute('type') || 'info';
    const message = this.getAttribute('message') || '';
    const open = this.hasAttribute('open');

    this.$message.textContent = message;
    this.$alert.className = `alert ${type}${open ? '' : ' hidden'}`;
    this.$icon.innerHTML = this._getIcon(type);
  }

  _onClose() {
    this.removeAttribute('open');
    this.$alert.classList.add('hidden');
    this.dispatchEvent(new CustomEvent('alert-close', { bubbles: true, composed: true }));
  }

  _getIcon(type) {
    const icons = {
      success: `<path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm-1 15-5-5 1.41-1.41L11 14.17l5.59-5.59L18 10Z"/>`,
      info: `<path d="M11 9h2V7h-2Zm0 8h2v-6h-2Zm1-15A10 10 0 1 0 22 12 10.011 10.011 0 0 0 12 2Z"/>`,
      warning: `<path d="M1 21h22L12 2Zm12-3h-2v-2h2Zm0-4h-2v-4h2Z"/>`,
      error: `<path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12Z"/>`
    };
    return icons[type] || icons.info;
  }
}

customElements.define('app-alert', AppAlert);