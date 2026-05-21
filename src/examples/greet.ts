import "../components/greet.js";

const inputElem = document.querySelector("#user-input") as HTMLInputElement | null;
const greetUser = document.querySelector("greet-user");

document
    .querySelector("#submit-btn")
    ?.addEventListener(
        "click", () => {
            if (!inputElem || !greetUser) return;

            greetUser.setAttribute("name", inputElem.value);
        }
    )
