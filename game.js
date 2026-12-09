import { getCenteringOffset, createRect, draw } from "/utils.js";
import controls from "./input.js";

const gameCanvas = document.getElementById("game");
const gameCtx = gameCanvas.getContext("2d");

const wallTileCanvas = document.createElement("canvas");
wallTileCanvas.width = 30;
wallTileCanvas.height = 30;
const wallTileCtx = wallTileCanvas.getContext("2d");
const wallTileCenterX = getCenteringOffset(30, 30, 28, 28)[0];
const wallTileCenterY = getCenteringOffset(30, 30, 28, 28)[1];
const wallTileCenter = createRect(wallTileCenterX, wallTileCenterY, 28, 28);
const wallTileBorder = createRect(0, 0, 30, 30);
wallTileCtx.fillStyle = "#2baaa6";
wallTileCtx.fill(wallTileBorder);
wallTileCtx.fillStyle = "#01f0f9";
wallTileCtx.fill(wallTileCenter);

const floorTileCanvas = document.createElement("canvas");
floorTileCanvas.width = 30;
floorTileCanvas.height = 30;
const floorTileCtx = floorTileCanvas.getContext("2d");
const floorTileCenterX = getCenteringOffset(30, 30, 28, 28)[0];
const floorTileCenterY = getCenteringOffset(30, 30, 28, 28)[1];
const floorTileCenter = createRect(floorTileCenterX, floorTileCenterY, 28, 28);
const floorTileBorder = createRect(0, 0, 30, 30);
floorTileCtx.fillStyle = "#964f1d";
floorTileCtx.fill(floorTileBorder);
floorTileCtx.fillStyle = "#874618";
floorTileCtx.fill(floorTileCenter);

const playerTileCanvas = document.createElement("canvas");
playerTileCanvas.width = 30;
playerTileCanvas.height = 30;
const playerTileCtx = playerTileCanvas.getContext("2d");
const playerTileCenterX = getCenteringOffset(30, 30, 28, 28)[0];
const playerTileCenterY = getCenteringOffset(30, 30, 28, 28)[1];
const playerTileCenter = createRect(playerTileCenterX, playerTileCenterY, 28, 28);
const playerTileBorder = createRect(0, 0, 30, 30);
playerTileCtx.fillStyle = "#ffd900";
playerTileCtx.fill(playerTileBorder);
playerTileCtx.fillStyle = "#fff700";
playerTileCtx.fill(playerTileCenter);

const voidTileCanvas = document.createElement("canvas");
voidTileCanvas.width = 30;
voidTileCanvas.height = 30;
const voidTileCtx = voidTileCanvas.getContext("2d");
const voidTileCenterX = getCenteringOffset(30, 30, 28, 28)[0];
const voidTileCenterY = getCenteringOffset(30, 30, 28, 28)[1];
const voidTileCenter = createRect(voidTileCenterX, voidTileCenterY, 28, 28);
const voidTileBorder = createRect(0, 0, 30, 30);
voidTileCtx.fillStyle = "#251c76";
voidTileCtx.fill(voidTileBorder);
voidTileCtx.fillStyle = "#191352";
voidTileCtx.fill(voidTileCenter);

let tiles = [];
let lastMoveTime = 0;
const moveCooldown = 100;

for (let y = 0; y < gameCanvas.height / 20; y++) {
    tiles[y] = [];
    for (let x = 0; x < gameCanvas.width / 20; x++) {
        let type = "void";

        tiles[y][x] = {
            posX: x * 30,
            posY: y * 30,
            type: type,
        };
    }
}

for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
        let type = "";
        if (x == 0 || x == 9 || y == 0 || y == 9) {
            type = "wall";
        } else {
            type = "floor";
        }

        tiles[y][x] = {
            posX: x * 30,
            posY: y * 30,
            type: type,
        };
    }
}

let player = {
    speed: 1,
    posX: 1,
    posY: 1,
};

tiles[player.posY][player.posX].type = "player";

for (let i = 0; i < 8; i++) {
    tiles[4][i].type = "wall";
}

console.log(tiles);

function gameLoop() {
    let now = performance.now();
    let moveCooldownDelta = now - lastMoveTime;
    gameCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

    let speed = player.speed;
    if (moveCooldownDelta > moveCooldown) {
        if (controls.rightPressed) {
            const nextPlayerX = player.posX + speed;
            let targetX = player.posX;

            for (let x = player.posX + 1; x <= nextPlayerX; x++) {
                if (
                    x >= tiles[player.posY].length ||
                    tiles[player.posY][x].type === "wall" ||
                    tiles[player.posY][x].type === "void"
                ) {
                    break;
                }

                targetX = x;
            }

            if (targetX !== player.posX) {
                tiles[player.posY][player.posX].type = "floor";
                player.posX = targetX;
                tiles[player.posY][player.posX].type = "player";
                lastMoveTime = now;
            }
        }
        if (controls.leftPressed) {
            const nextPlayerX = player.posX - speed;
            let targetX = player.posX;

            for (let x = player.posX - 1; x >= nextPlayerX; x--) {
                if (x < 0 || tiles[player.posY][x].type === "wall" || tiles[player.posY][x].type === "void") {
                    break;
                }

                targetX = x;
            }

            if (targetX !== player.posX) {
                tiles[player.posY][player.posX].type = "floor";
                player.posX = targetX;
                tiles[player.posY][player.posX].type = "player";
                lastMoveTime = now;
            }
        }
        if (controls.downPressed) {
            const nextPlayerY = player.posY + speed;
            let targetY = player.posY;

            for (let y = player.posY + 1; y <= nextPlayerY; y++) {
                if (
                    y >= tiles.length ||
                    tiles[y][player.posX].type === "wall" ||
                    tiles[y][player.posX].type === "void"
                ) {
                    break;
                }

                targetY = y;
            }

            if (targetY !== player.posY) {
                tiles[player.posY][player.posX].type = "floor";
                player.posY = targetY;
                tiles[player.posY][player.posX].type = "player";
                lastMoveTime = now;
            }
        }
        if (controls.upPressed) {
            const nextPlayerY = player.posY - speed;
            let targetY = player.posY;

            for (let y = player.posY - 1; y >= nextPlayerY; y--) {
                if (y < 0 || tiles[y][player.posX].type === "wall" || tiles[y][player.posX].type === "void") {
                    break;
                }

                targetY = y;
            }

            if (targetY !== player.posY) {
                tiles[player.posY][player.posX].type = "floor";
                player.posY = targetY;
                tiles[player.posY][player.posX].type = "player";
                lastMoveTime = now;
            }
        }
    }

    for (const row of tiles) {
        for (const tile of row) {
            if (tile.type == "void") {
                draw(tile, voidTileCanvas, gameCtx);
            }
            if (tile.type == "wall") {
                draw(tile, wallTileCanvas, gameCtx);
            }
            if (tile.type == "floor") {
                draw(tile, floorTileCanvas, gameCtx);
            }
            if (tile.type == "player") {
                draw(tile, playerTileCanvas, gameCtx);
            }
        }
    }
    requestAnimationFrame(gameLoop);
}
gameLoop();
