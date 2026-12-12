const r = require("raylib");
const g = require("./geometry");

const createObstacle = (x, groundLevel) => {
  const width = g.getRandom(16, 48);
  const height = g.getRandom(32, 48);
  const color = r.RED;
  const velocity = { x: 200, y: 0 };
  const gap = g.getRandom(110, 250);
  const y = groundLevel - height;

  return {
    shape: { x, y, width, height },
    color,
    velocity,
    startX: x,
    groundLevel,
    gap,
  };
};

const move = ({ shape, velocity }, deltaTime) =>
  (shape.x -= velocity.x * deltaTime);

const shouldCreateNew = ({ shape, startX, gap }) => shape.x <= startX - gap;

const addObstacle = (obstacles) => {
  const lastObstacle = obstacles.at(-1);
  const {
    shape: { x, width },
    gap,
    groundLevel,
  } = lastObstacle;
  const nextX = x + width + gap;

  obstacles.push(createObstacle(nextX, groundLevel));
};

const isBoundaryTouch = (obstacleX, obstacleWidth) =>
  obstacleX + obstacleWidth <= 0;

const updateObstacles = (obstacles, deltaTime, game) => {
  const {
    shape: { x, width },
  } = obstacles[0];

  if (shouldCreateNew(obstacles.at(-1))) {
    addObstacle(obstacles);
  }

  for (const obstacle of obstacles) {
    move(obstacle, deltaTime);
  }

  if (isBoundaryTouch(x, width)) {
    game.score++;
    obstacles.shift();
  }
};

const drawObstacle = ({ shape, color }) => r.DrawRectangleRec(shape, color);

const drawObstacles = (obstacles) => {
  for (const obstacle of obstacles) {
    drawObstacle(obstacle);
  }
};

module.exports = {
  createObstacle,
  drawObstacle,
  drawObstacles,
  updateObstacles,
};
