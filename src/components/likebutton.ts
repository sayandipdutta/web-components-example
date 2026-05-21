export class LikeButton extends HTMLElement {
    private count: number;
    private shadow: ShadowRoot;

    constructor() {
        super();
        this.count = 0;
        this.shadow = this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.render();

        this.shadow
            .querySelector("button")
            ?.addEventListener("click", this.handleClick);
    }

    private updateLabel() {
        const label = this.shadow.querySelector("#label");
        if (!label) return;

        label.textContent = `Like [${this.count}]`;
    }

    // In order to pass this method as callback, proper `this` binding needs to be
    // maintained. If it were a regular method, instead of doing:
    // `addEventListener("click", this.handleClick)`, we would have to either:
    // `addEventListener("click", this.handleClick.bind(this))`, or:
    // `addEventListener("click", () => this.handleClick())`
    //
    // However the arrow function method uses more memory, as this silently transforms into:
    // ```ts
    // constructor() {
    //     this.handleClick = /* body of handleClick */
    // }
    // ```
    // Which is why it does not get shared as part of the prototype of the class.
    private handleClick = () => {
        this.count++;
        this.updateLabel();

        this.dispatchEvent(
            new CustomEvent(
                "liked",
                {
                    detail: {
                        count: this.count
                    },
                    bubbles: true,
                    composed: true,
                }
            )
        );
    }

    private render() {
        this.shadow.innerHTML = `
            <style>
                button {
                    padding: 12px;
                }
            </style>

            <button>
                <span id="label">Like</span>
            </button>
        `;
    }
}

customElements.define("like-button", LikeButton);
