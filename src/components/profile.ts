export class Profile extends HTMLElement {
    private shadow: ShadowRoot;

    constructor() {
        super()

        this.shadow = this.attachShadow({ mode: "closed" });
    }

    connectedCallback() {
        this.render();
    }

    private render() {
        this.shadow.innerHTML = `
            <style>
                .card {
                    border: 1px solid #ccc;
                    border-radius: 12px;
                    max-width: 500px;
                    padding: 16px;
                    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
                }
            </style>
            <div class="card">
                <div class="pic">
                    <slot name="pfp"></slot>
                </div>
                <slot name="usr"></slot>
                <slot name="bio"></slot>
            </div>
        `;
    }
}

customElements.define("profile-card", Profile);
