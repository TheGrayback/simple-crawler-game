export const ROOM_SIZE = 11;
export const ROOM_STEP = ROOM_SIZE - 1;
export const ROOM_COLUMNS = 2;
export const ROOM_ROWS = 2;
export const MAP_WIDTH = ROOM_COLUMNS * ROOM_STEP + 1;
export const MAP_HEIGHT = ROOM_ROWS * ROOM_STEP + 1;
export const TILE_SIZE = 30;

function createRoomLayout(roomX, roomY) {
    const layout = [];

    for (let y = 0; y < ROOM_SIZE; y++) {
        layout[y] = [];
        for (let x = 0; x < ROOM_SIZE; x++) {
            const isBorder =
                x === 0 ||
                x === ROOM_SIZE - 1 ||
                y === 0 ||
                y === ROOM_SIZE - 1;

            layout[y][x] = isBorder ? "wall" : "floor";
        }
    }

    // The starting room keeps the inner wall from the previous map.
    if (roomX === 0 && roomY === 0) {
        for (let x = 0; x < 8; x++) {
            layout[4][x] = "wall";
        }
    }

    return layout;
}

export function createRooms() {
    const rooms = [];

    for (let roomY = 0; roomY < ROOM_ROWS; roomY++) {
        rooms[roomY] = [];
        for (let roomX = 0; roomX < ROOM_COLUMNS; roomX++) {
            rooms[roomY][roomX] = {
                roomX: roomX,
                roomY: roomY,
                offsetX: roomX * ROOM_STEP,
                offsetY: roomY * ROOM_STEP,
                layout: createRoomLayout(roomX, roomY),
            };
        }
    }

    return rooms;
}

export function buildWorldTiles(rooms) {
    const tiles = [];

    for (let y = 0; y < MAP_HEIGHT; y++) {
        tiles[y] = [];
        for (let x = 0; x < MAP_WIDTH; x++) {
            tiles[y][x] = {
                posX: x * TILE_SIZE,
                posY: y * TILE_SIZE,
                type: "void",
            };
        }
    }

    for (const roomRow of rooms) {
        for (const room of roomRow) {
            for (let y = 0; y < ROOM_SIZE; y++) {
                for (let x = 0; x < ROOM_SIZE; x++) {
                    tiles[room.offsetY + y][room.offsetX + x].type =
                        room.layout[y][x];
                }
            }
        }
    }

    return tiles;
}
