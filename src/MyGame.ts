// MyGame - Example implementation of Game interface

import { Game, GameFramework } from "./index.js";

export class Rectangle {
    private x : number;
    private y : number;
    public constructor(x: number, y: number) {
        this.x = x;
        this.y = y;  
    }  

    public update(deltaTime: number): void {
        this.x += deltaTime * 50;
        this.y += deltaTime * 50;
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = "green";
        ctx.fillRect(this.x, this.y, 50, 50);
    }
}

export class Circle {
    private x : number;
    private y : number;
    public constructor(x: number, y: number) {
        this.x = x;
        this.y = y;  
    }  

    public update(deltaTime: number): void {
        this.x += deltaTime * 50;
        this.y += deltaTime * 50;
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = "green";
        ctx.beginPath();
        ctx.arc(this.x, this.y, 25, 0, 2 * Math.PI);
        ctx.fill();
    }
}

// start using objects
export class MyGame extends Game {
    private rectangles: Rectangle[] = [];
    private circles: Circle[] = [];
    
    init(): void {
        this.rectangles.push(new Rectangle(100, 100));
        this.circles.push(new Circle(200, 200));
        this.circles.push(new Circle(300, 300));
        this.circles.push(new Circle(300, 400));
    }

    update(deltaTime: number): void {
        console.log("Delta Time" + deltaTime);
        for (const rectangle of this.rectangles) {
            rectangle.update(deltaTime);
        }
        for (const circle of this.circles) {
            circle.update(deltaTime);
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        //ctx.clearRect(0, 0, 800, 600); // Clear the canvas
        for (const rectangle of this.rectangles) {
            rectangle.render(ctx);  
        }
        for (const circle of this.circles) {
            circle.render(ctx);
        }
    }

    onMouseClick(x: number, y: number): void {
        console.log(`Mouse clicked at: (${x}, ${y})`);
        }
}

export function startMyGame(): void {
    const game = new MyGame();
    const framework = new GameFramework(game, 800, 600, "canvas");
    framework.start();
}

if (typeof document !== "undefined") {
    startMyGame();
}
