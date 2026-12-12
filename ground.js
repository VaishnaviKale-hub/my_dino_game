const r = require("raylib");

const createGround = (x, y, width, height, color) => {
  return {
    shape: { x, y, width, height },
    color,
  };
};

const drawGround = ({ shape, color }) => r.DrawRectangleRec(shape, color);

module.exports = {
  createGround,
  drawGround,
};
