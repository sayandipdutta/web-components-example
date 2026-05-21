export class GreetUser extends HTMLElement {
    static observedAttributes = ["name"];

    connectedCallback() {
        this.render()
    }

    attributeChangedCallback() {
        this.render()
    }

    private render() {
        this.innerHTML = `
            <p>Hello ${this.name}!</p>
        `
    }

    private get name() {
        return this.getAttribute("name") ?? "Guest";
    }
}

customElements.define("greet-user", GreetUser);
