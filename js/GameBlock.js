export class GameBlock {
    container;

    constructor() {
        this.container = document.getElementById("data");
    }
    
    createBlock(id) {
        const content = `
            <div class="block" id="${id}"><p class=numberLabel>${id}</p></div>
        `
        this.container.insertAdjacentHTML("beforeend", content);
        document.getElementById(id).style.backgroundColor = randomColour()
    }
}

function randomColour() {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    return "rgb(" + r + "," + g + "," + b + ")"
}