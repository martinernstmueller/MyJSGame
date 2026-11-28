// MyGame - Example implementation of Game interface

import { Game, GameFramework } from "./index.js";

// start using objects
class MyGame extends Game {
    private x: number = 0;
    private y: number = 0;
    private posX: number = 1;
    private posY: number = 1;

    init(): void {

    }

    update(deltaTime: number): void {
        console.log("Delta Time" + deltaTime);
        if (this.x > 800) {
            this.posX = -1;
        }
        else if (this.x < 0) { 
            this.posX = 1;
        }

        if (this.y > 600) {
            this.posY = -1;
        }
        else if (this.y < 0) {
            this.posY = 1;
        }
        this.x += deltaTime * 100 * this.posX;
        this.y += deltaTime * 50 * this.posY;
    }

    render(ctx: CanvasRenderingContext2D): void {
        //ctx.clearRect(0, 0, 800, 600); // Clear the canvas
        ctx.fillStyle = "green";
        ctx.fillRect(this.x, this.y, 10, 50); // Draw a rectangle at the current position
    }
}

const game = new MyGame();
const framework = new GameFramework(game, 800, 600, "canvas");
framework.start();
console.log("test");
