export class Counter extends HTMLElement {
    private count = 0;

    connectedCallback() {
        this.innerHTML = `
            <div>
                <p> Counter:
                    <span id="count">${this.count}</span>
                </p>

                <button>Increment</button>
            </div>
        `

        this
            .querySelector("button")
            ?.addEventListener(
                "click", () => {
                    this.count++;
                    const count = this.querySelector("#count");
                    if (!count) return;
                    count.textContent = String(this.count);
                }
            );
    }

}

customElements.define("x-counter", Counter);
