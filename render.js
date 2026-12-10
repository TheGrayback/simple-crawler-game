import { draw } from "./utils.js";

export function render(ctx, canvas, tiles, tileCanvases) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const row of tiles) {
        for (const tile of row) {
            const tileCanvas = tileCanvases[tile.type];
            if (tileCanvas) {
                draw(tile, tileCanvas, ctx);
            }
        }
    }
}
