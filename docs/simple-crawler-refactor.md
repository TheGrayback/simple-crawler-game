# План: отделить рендер от игровой логики

Правило: один шаг = один коммит. После каждого шага игра должна запускаться. После правок — жёсткая перезагрузка (`Ctrl+Shift+R`).

## Шаг 0 — Починить `lastMoveTime`

**Тебе:** сейчас игра падает с `TypeError` при первом движении, потому что импортированную `lastMoveTime` нельзя присваивать.

**Модели:**
```
Work in: /home/grayback/petprojects/simple-crawler-game

1. File state.js: add this function before the final `export { ... }` line:

export function setLastMoveTime(value) {
    lastMoveTime = value;
}

2. File game.js: replace every `lastMoveTime = now;` with `setLastMoveTime(now);`
   (there are 4 places). Add `setLastMoveTime` to the import from state.js.

Change nothing else. Report the line numbers you changed.
```

## Шаг 1 — Создать `tiles.js`

**Тебе:** выносим создание offscreen-текстур тайлов в отдельный файл, `game.js` пока не трогаем.

**Модели:**
```
Work in: /home/grayback/petprojects/simple-crawler-game

Create a new file tiles.js.
Move the four canvas-creation blocks from the top of game.js into it, verbatim:
wall, floor, player, void.
Import helpers with: import { getCenteringOffset, createRect } from "./utils.js";

Add at the end of tiles.js:

export const tileCanvases = {
    void: voidTileCanvas,
    wall: wallTileCanvas,
    floor: floorTileCanvas,
    player: playerTileCanvas,
};

Do NOT modify game.js yet. Do not rename any variables.
```

## Шаг 2 — Подключить `tiles.js` в `game.js`

**Тебе:** убираем дубли текстур из `game.js` и берём их из `tiles.js`.

**Модели:**
```
Work in: /home/grayback/petprojects/simple-crawler-game

In game.js:
1. Add: import { tileCanvases } from "./tiles.js";
2. Delete the four canvas-creation blocks (wall, floor, player, void) that now live
   in tiles.js.
3. Change the utils import to only what is still used, most likely:
   import { draw } from "./utils.js";
4. In the render loop replace:
   voidTileCanvas   -> tileCanvases.void
   wallTileCanvas   -> tileCanvases.wall
   floorTileCanvas  -> tileCanvases.floor
   playerTileCanvas -> tileCanvases.player

Change nothing else. Report any leftover references to the old canvas names.
```

## Шаг 3 — Создать `render.js`

**Тебе:** готовим чистую функцию отрисовки, которая только читает состояние и рисует.

**Модели:**
```
Work in: /home/grayback/petprojects/simple-crawler-game

Create a new file render.js with exactly this content:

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

Do NOT modify game.js yet.
```

## Шаг 4 — Использовать `render()` в `game.js`

**Тебе:** заменяем вручную написанный цикл отрисовки одним вызовом `render()`.

**Модели:**
```
Work in: /home/grayback/petprojects/simple-crawler-game

In game.js:
1. Add: import { render } from "./render.js";
2. Remove `gameCtx.clearRect(...)`.
3. Remove the nested `for (const row of tiles) { ... }` drawing loop.
4. Where that loop was, call:
   render(gameCtx, gameCanvas, tiles, tileCanvases);
5. Remove the `draw` import if it is no longer used.

Keep everything else, including the movement code, unchanged.
```

## Шаг 5 — Создать `update.js`

**Тебе:** переносим всю логику движения в отдельный модуль без canvas и DOM.

**Модели:**
```
Work in: /home/grayback/petprojects/simple-crawler-game

Create a new file update.js with exactly this content:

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

Do NOT modify game.js yet.
```

## Шаг 6 — Использовать `update()` в `game.js`

**Тебе:** `game.js` превращается в тонкую точку сборки: обновить, отрисовать, повторить.

**Модели:**
```
Work in: /home/grayback/petprojects/simple-crawler-game

In game.js:
1. Add: import { update } from "./update.js";
2. Replace the entire function body of gameLoop with:

    update(controls, performance.now());
    render(gameCtx, gameCanvas, tiles, tileCanvases);
    requestAnimationFrame(gameLoop);

So the function becomes:

function gameLoop() {
    update(controls, performance.now());
    render(gameCtx, gameCanvas, tiles, tileCanvases);
    requestAnimationFrame(gameLoop);
}

Do not remove unused imports; they are harmless.
Report the final contents of gameLoop.
```

## Шаг 7 — Финальная проверка

**Тебе:** убеждаемся, что поведение не изменилось и консоль чистая.

**Модели:**
```
Work in: /home/grayback/petprojects/simple-crawler-game

Do NOT change any code. Open the game, hard reload (Ctrl+Shift+R), and report
PASS/FAIL for each item with one short sentence:

1. No errors in the browser console.
2. All four tile types render with the same colors as before.
3. The player moves in all four directions and respects the 100 ms cooldown.
4. Moving down and up stops before a wall, a void tile, and the map edge.
5. Moving left and right stops before a wall, a void tile, and the map edge.
6. game.js no longer contains canvas tile creation, drawing loops, or movement code.
```
