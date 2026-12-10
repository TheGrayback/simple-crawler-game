
import { render } from "/render.js";
import { update } from "/update.js";
import controls from "./input.js";
import { tiles, lastMoveTime, moveCooldown, player, setLastMoveTime } from "/state.js";
import { tileCanvases } from "/tiles.js";

const gameCanvas = document.getElementById("game");
const gameCtx = gameCanvas.getContext("2d");

// Start game loop
// tiles, lastMoveTime, moveCooldown are initialized in state.js

function gameLoop() {
    update(controls, performance.now());
    render(gameCtx, gameCanvas, tiles, tileCanvases);
    requestAnimationFrame(gameLoop);
}
gameLoop();
