import { tiles, player, moveCooldown, lastMoveTime, setLastMoveTime } from "./state.js";

export function update(controls, now) {
    if (now - lastMoveTime <= moveCooldown) {
        return;
    }

    const speed = player.speed;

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
            setLastMoveTime(now);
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
            setLastMoveTime(now);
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
            setLastMoveTime(now);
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
            setLastMoveTime(now);
        }
    }
}
