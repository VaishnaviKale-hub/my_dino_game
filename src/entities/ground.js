const r = require("raylib");

const createGround = (x, y, width, height, color) => {
  const shape = { x, y, width, height };

  const draw = () => r.DrawRectangleRec(shape, color);
  const getAbovePoint = (height) => shape.y - height;

  return {
    shape,
    draw,
    getAbovePoint,
  };
};

module.exports = {
  createGround,
};
