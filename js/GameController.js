import { GameBlock } from "./GameBlock.js";
import { UserInterface } from "./UserInterface.js";
import { STRINGS } from "./strings.js";
import { USER_MSG } from "../lang/messages/en/user.js";

export class GameController {
    gameBlock;
    menu;
    clickedOrder;

    constructor()
    {
        this.gameBlock = new GameBlock()
        this.menu = new UserInterface()
        this.clickedOrder = []
    }

    startingMenu()
    {
        this.menu.createMenu()

        document.getElementById("go").addEventListener("click", () => {
            let numericField = document.getElementById("numericInput");
            let value = numericField.value
            if(value > 7 || value < 3)
            {
                alert(USER_MSG.BUTTONS_ALERT)
            }
            else 
            {
                clearHTML()
                game.startGame(value)
            }    
        })
    }

    async startGame(amountOfBlocks)
    {
        this.createBlocks(amountOfBlocks)
        await new Promise(resolve => setTimeout(resolve, amountOfBlocks * 1000))
        this.clearLabels(amountOfBlocks)
        await this.randomizeBlockLocations(amountOfBlocks)

        for(let i = 1; i <= amountOfBlocks; i++)
        {
            const block = document.getElementById(i)
            block.onclick = () => {
                this.clickedOrder.push(i)
                if(this.checkOrder())
                {
                    alert(USER_MSG.WRONG_ORDER)
                    clearHTML()
                    this.clickedOrder.length = 0
                    this.startingMenu()
                }
                if(this.clickedOrder.length == amountOfBlocks)
                {
                    alert(USER_MSG.CORRECT_ORDER)
                    clearHTML()
                    this.clickedOrder.length = 0
                    this.startingMenu()
                }
            }
        }
    }

    createBlocks(amountOfBlocks)
    {
        for(let i = 1; i <= amountOfBlocks; i++)
        {
            this.gameBlock.createBlock(i)
        }
    }

    clearLabels(amountOfBlocks)
    {
        const numberLabel = document.getElementsByClassName("numberLabel")
        for(let i = 0; i < amountOfBlocks; i++)
        {
            numberLabel[i].innerHTML = ''   
        }
    }

    async randomizeBlockLocations(amountOfBlocks)
    {
        for(let i = 0; i < amountOfBlocks; i++)
        {
            for(let i = 1; i <= amountOfBlocks; i++)
            {
                const block = document.getElementById(i)
                block.style.position = "fixed"
                block.style.top = (Math.random() * (window.innerHeight - 50)) + STRINGS.PX
                block.style.left = (Math.random() * (window.innerWidth - 100)) + STRINGS.PX
            }
            await new Promise(resolve => setTimeout(resolve, 1000))
        }
    }

    checkOrder()
    {
        for(let i = 0; i < this.clickedOrder.length; i++)
        {
            if(this.clickedOrder[i] != i + 1)
            {
                return true
            }
        }
        return false
    }
}

const game = new GameController()
game.startingMenu()

function clearHTML()
{
    const container = document.getElementById("data");
    container.innerHTML = "";
}