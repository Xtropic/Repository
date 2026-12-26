// PixiJS 8 keeps a shape's own drawing for ever when the shape is destroyed as every panel here is, with
// destroy({ children: true }): it only lets the drawing go when given no options at all, or context: true. A panel redrawn
// often filled an Xbox's memory (Snooze's drill, 26 December 2026). So a drawing that belongs to one shape goes with it.
import { Graphics, type GraphicsContext } from "pixi.js";

const destroy = Graphics.prototype.destroy;
Graphics.prototype.destroy = function (this: Graphics, options): void {
  const own = (this as unknown as { _ownedContext: GraphicsContext | null })._ownedContext;
  destroy.call(this, options); own?.destroy(); // (does nothing when it has gone already)
};
