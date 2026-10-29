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
wallTileCtx.fillStyle = "red";
wallTileCtx.fill(wallTileBorder);
wallTileCtx.fillStyle = "cyan";
wallTileCtx.fill(wallTileCenter);

const floorTileCanvas = document.createElement("canvas");
floorTileCanvas.width = 30;
floorTileCanvas.height = 30;
const floorTileCtx = floorTileCanvas.getContext("2d");
const floorTileCenterX = getCenteringOffset(30, 30, 28, 28)[0];
const floorTileCenterY = getCenteringOffset(30, 30, 28, 28)[1];
const floorTileCenter = createRect(floorTileCenterX, floorTileCenterY, 28, 28);
const floorTileBorder = createRect(0, 0, 30, 30);
floorTileCtx.fillStyle = "gray";
floorTileCtx.fill(floorTileBorder);
floorTileCtx.fillStyle = "black";
floorTileCtx.fill(floorTileCenter);

const playerTileCanvas = document.createElement("canvas");
playerTileCanvas.width = 30;
playerTileCanvas.height = 30;
const playerTileCtx = playerTileCanvas.getContext("2d");
const playerTileCenterX = getCenteringOffset(30, 30, 28, 28)[0];
const playerTileCenterY = getCenteringOffset(30, 30, 28, 28)[1];
const playerTileCenter = createRect(playerTileCenterX, playerTileCenterY, 28, 28);
const playerTileBorder = createRect(0, 0, 30, 30);
playerTileCtx.fillStyle = "white";
playerTileCtx.fill(playerTileBorder);
playerTileCtx.fillStyle = "yellow";
playerTileCtx.fill(playerTileCenter);

let tiles = [];
let lastMoveTime = 0;
const moveCooldown = 100;

for (let y = 0; y < 10; y++) {
    tiles[y] = [];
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
    tiles[4][i].type = "wall"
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
            if (tiles[player.posY][nextPlayerX].type !== "wall") {
                tiles[player.posY][player.posX].type = "floor";
                player.posX = nextPlayerX;
                tiles[player.posY][nextPlayerX].type = "player";
                lastMoveTime = now;
            }
        }
        if (controls.leftPressed) {
            const nextPlayerX = player.posX - speed;
            if (tiles[player.posY][nextPlayerX].type  !== "wall") {
                tiles[player.posY][player.posX].type = "floor";
                player.posX = nextPlayerX;
                tiles[player.posY][nextPlayerX].type = "player";
                lastMoveTime = now;
            }
        }
        if (controls.downPressed) {
            const nextPlayerY = player.posY + speed;
            if (tiles[nextPlayerY][player.posX].type  !== "wall") {
                tiles[player.posY][player.posX].type = "floor";
                player.posY = nextPlayerY;
                tiles[nextPlayerY][player.posX].type = "player";
                lastMoveTime = now;
            }
        }
        if (controls.upPressed) {
            const nextPlayerY = player.posY - speed;
            if (tiles[nextPlayerY][player.posX].type  !== "wall") {
                tiles[player.posY][player.posX].type = "floor";
                player.posY = nextPlayerY;
                tiles[nextPlayerY][player.posX].type = "player";
                lastMoveTime = now;
            }
        }
    }

    for (const row of tiles) {
        for (const tile of row) {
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
