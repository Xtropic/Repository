import { Container, Graphics, GraphicsContext } from "pixi.js";
import { expect, it } from "vitest";
import "../../src/core/tidy";

it("a panel cleared with its children lets go of every shape's drawing, but never of a shared one", () => {
  const box = new Container(), own = new Graphics().rect(0, 0, 5, 5).fill(0xffffff), shared = new GraphicsContext().rect(0, 0, 5, 5).fill(0xffffff), borrowed = new Graphics(shared), context = own.context;
  box.addChild(own, borrowed); box.destroy({ children: true });
  expect(context.destroyed).toBe(true); expect(shared.destroyed).toBe(false);
});
