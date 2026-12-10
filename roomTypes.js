function basicRoomBuilder(roomSize) {
    const layout = [];
    for (let y = 0; y < roomSize; y++) {
        layout[y] = [];
        for (let x = 0; x < roomSize; x++) {
            const isBorder = x === 0 || x === roomSize - 1 || y === 0 || y === roomSize - 1;
            layout[y][x] = isBorder ? "wall" : "floor";
        }
    }
    return layout;
}

function basicRoomBuilderDoorRight(roomSize) {
    const layout = basicRoomBuilder(roomSize);
    layout[5][roomSize - 1] = "floor";
    return layout;
}

export const basicRoom = {
    roomBuilder: basicRoomBuilder,
};
export const basicRoomDRight = {
    roomBuilder: basicRoomBuilderDoorRight,
};
