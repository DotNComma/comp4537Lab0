import { STRINGS } from "./strings.js";

export class UserInterface {
    container;
    content;

    constructor() {
        this.container = document.getElementById("data");
         this.content = `
            <p>${STRINGS.STARTING_QUESTION}</p>
            <input type="number" id="numericInput" min="3" max="7" required="required">
            <button id="go">${STRINGS.START}</button>
        `;
    }

    createMenu()
    {
        this.container.insertAdjacentHTML("beforeend", this.content);
    }
}