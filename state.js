import { createRooms, buildWorldTiles } from "./rooms.js";
import { levelOne } from "./levels.js";

let lastMoveTime = 0;
const moveCooldown = 100;

let player = {
    speed: 1,
    posX: 1,
    posY: 1,
};



const rooms = createRooms(levelOne);
let tiles = buildWorldTiles(rooms);

// Set player position
tiles[player.posY][player.posX].type = "player";

export function setLastMoveTime(value) {
    lastMoveTime = value;
}

export { tiles, rooms, lastMoveTime, moveCooldown, player };
