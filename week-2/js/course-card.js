class CourseCard extends HTMLElement {
  static get observedAttributes() {
    return ["title", "duration", "level", "image", "badge"];
  }

  constructor() {
    super();
    this._root = this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this.render();
    }
  }

  get title() {
    return this.getAttribute("title") || "Course";
  }

  get duration() {
    return this.getAttribute("duration") || "";
  }

  get level() {
    return this.getAttribute("level") || "";
  }

  get image() {
    return (
      this.getAttribute("image") ||
      "https://picsum.photos/seed/course-default/800/500"
    );
  }

  get badge() {
    return this.getAttribute("badge") || "";
  }

  render() {
    const badgeHtml = this.badge
      ? `<span class="card__badge">${this.badge}</span>`
      : "";

    this._root.innerHTML = `
      <style>
        :host {
          --card-bg: #ffffff;
          --card-text: #1c2430;
          --card-muted: #5c6b7a;
          --card-accent: #0d6e6e;
          --card-border: #d8e0e8;
          --card-shadow: rgba(28, 36, 48, 0.12);
          --card-radius: 0.75rem;
          display: block;
          height: 100%;
        }

        :host-context([data-theme="dark"]) {
          --card-bg: #1c2530;
          --card-text: #eef3f8;
          --card-muted: #9aabbc;
          --card-accent: #3dbebe;
          --card-border: #2c3a4a;
          --card-shadow: rgba(0, 0, 0, 0.45);
        }

        .card {
          height: 100%;
          display: flex;
          flex-direction: column;
          background: var(--card-bg);
          color: var(--card-text);
          border: 1px solid var(--card-border);
          border-radius: var(--card-radius);
          overflow: hidden;
          box-shadow: 0 0.35rem 0.9rem var(--card-shadow);
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }

        .card:hover {
          transform: translateY(-0.4rem);
          box-shadow: 0 0.9rem 1.6rem var(--card-shadow);
        }

        .card__media {
          position: relative;
          overflow: hidden;
        }

        .card__media img {
          width: 100%;
          max-width: 100%;
          height: 10rem;
          object-fit: cover;
          display: block;
        }

        .card__badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          background: var(--card-accent);
          color: #fff;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 0.25rem 0.5rem;
          border-radius: 0.35rem;
          animation: pulse 1.8s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }

        .card__body {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          padding: 1.1rem 1.15rem 1.25rem;
          flex: 1;
        }

        .card__title {
          margin: 0;
          font-family: "Fraunces", Georgia, serif;
          font-size: 1.35rem;
          line-height: 1.2;
        }

        .card__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .card__meta li {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--card-accent);
          background: color-mix(in srgb, var(--card-accent) 12%, transparent);
          border-radius: 999px;
          padding: 0.25rem 0.65rem;
        }

        .card__desc {
          margin: 0;
          color: var(--card-muted);
          font-size: 0.95rem;
          line-height: 1.55;
          flex: 1;
        }

        ::slotted(*) {
          margin: 0;
          color: var(--card-muted);
          font-size: 0.95rem;
          line-height: 1.55;
        }
      </style>
      <article class="card">
        <div class="card__media">
          <img src="${this.image}" alt="${this.title} course" loading="lazy" width="800" height="500" />
          ${badgeHtml}
        </div>
        <div class="card__body">
          <h3 class="card__title">${this.title}</h3>
          <ul class="card__meta">
            <li>${this.duration}</li>
            <li>${this.level}</li>
          </ul>
          <div class="card__desc">
            <slot>No description provided.</slot>
          </div>
        </div>
      </article>
    `;
  }
}

customElements.define("course-card", CourseCard);
