import { describe, expect, it, vi } from "vitest";
import { Circle, MyGame, Rectangle } from "./MyGame.js";

describe("Rectangle", () => {
    it("moves by delta time", () => {
        const rectangle = new Rectangle(100, 100);
        rectangle.update(0.5);

        const ctx = createMockContext();
        rectangle.render(ctx);

        expect(ctx.fillRect).toHaveBeenCalledWith(125, 125, 50, 50);
    });

    it("renders a green square", () => {
        const rectangle = new Rectangle(10, 20);
        const ctx = createMockContext();

        rectangle.render(ctx);

        expect(ctx.fillStyle).toBe("green");
        expect(ctx.fillRect).toHaveBeenCalledWith(10, 20, 50, 50);
    });
});

describe("Circle", () => {
    it("moves by delta time", () => {
        const circle = new Circle(200, 200);
        circle.update(0.5);

        const ctx = createMockContext();
        circle.render(ctx);

        expect(ctx.arc).toHaveBeenCalledWith(225, 225, 25, 0, 2 * Math.PI);
    });

    it("renders a green circle", () => {
        const circle = new Circle(30, 40);
        const ctx = createMockContext();

        circle.render(ctx);

        expect(ctx.fillStyle).toBe("green");
        expect(ctx.beginPath).toHaveBeenCalledOnce();
        expect(ctx.arc).toHaveBeenCalledWith(30, 40, 25, 0, 2 * Math.PI);
        expect(ctx.fill).toHaveBeenCalledOnce();
    });
});

describe("MyGame", () => {
    it("initializes one rectangle and two circles", () => {
        const game = new MyGame();

        game.init();

        const ctx = createMockContext();
        game.render(ctx);

        expect(ctx.fillRect).toHaveBeenCalledTimes(1);
        expect(ctx.arc).toHaveBeenCalledTimes(2);
    });

    it("updates every shape", () => {
        const game = new MyGame();
        game.init();

        game.update(1);

        const ctx = createMockContext();
        game.render(ctx);

        expect(ctx.fillRect).toHaveBeenCalledWith(150, 150, 50, 50);
        expect(ctx.arc).toHaveBeenNthCalledWith(1, 250, 250, 25, 0, 2 * Math.PI);
        expect(ctx.arc).toHaveBeenNthCalledWith(2, 350, 350, 25, 0, 2 * Math.PI);
    });
});

function createMockContext(): CanvasRenderingContext2D {
    return {
        fillStyle: "",
        font: "",
        beginPath: vi.fn(),
        fill: vi.fn(),
        fillRect: vi.fn(),
        arc: vi.fn(),
        fillText: vi.fn(),
    } as unknown as CanvasRenderingContext2D;
}
