let tiles = [];
let lastMoveTime = 0;
const moveCooldown = 100;

let player = {
    speed: 1,
    posX: 1,
    posY: 1,
};

// Set border walls and floor (10x10 grid)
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

// Set player position
tiles[player.posY][player.posX].type = "player";

// Set internal walls
for (let i = 0; i < 8; i++) {
    tiles[4][i].type = "wall";
}

export function setLastMoveTime(value) {
    lastMoveTime = value;
}

export { tiles, lastMoveTime, moveCooldown, player };
