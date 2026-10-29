export function createRect(posX, posY, width, height) {
    const path = new Path2D();
    path.rect(posX, posY, width, height);
    return path;
}

export function draw(objectPosition, objectCanvas, gameCtx) {
    gameCtx.drawImage(objectCanvas, objectPosition.posX, objectPosition.posY);
}

export function getCenteringOffset(sizeX1, sizeY1, sizeX2, sizeY2) {
    const x = Math.abs((sizeX1 - sizeX2) / 2);
    const y = Math.abs(sizeY1 - sizeY2) / 2;
    return [x, y];
}

export function regCollide(player, target, nextX, nextY) {
    const collisionX =
        Math.max(nextX, target.posX) < Math.min(nextX + player.canvasWidth, target.posX + target.canvasWidth);

    const collisionY =
        Math.max(nextY, target.posY) < Math.min(nextY + player.canvasHeight, target.posY + target.canvasHeight);

    return collisionX && collisionY;
}