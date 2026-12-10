import { getCenteringOffset, createRect } from "./utils.js";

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

export const tileCanvases = {
    void: voidTileCanvas,
    wall: wallTileCanvas,
    floor: floorTileCanvas,
    player: playerTileCanvas,
};
