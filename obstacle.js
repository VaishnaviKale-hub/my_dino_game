const r = require("raylib");
const g = require("./geometry");
let textures;

const loadTextures = () => {
  textures = {
    cactus: r.LoadTexture("./images/cactus.png"),
    cactusPair: r.LoadTexture("./images/cactus_pair.png"),
  };
};

const createObstacle = (x, groundLevel) => {
  const width = r.GetRandomValue(16, 32);
  const height = r.GetRandomValue(32, 48);
  const color = r.RED;
  const velocity = { x: 250, y: 0 };
  const gap = g.getRandom(150, 300);
  const y = groundLevel - height;
  const randomIndex = r.GetRandomValue(0, 1);
  const texture = [textures.cactus, textures.cactusPair][randomIndex];

  return {
    shape: { x, y, width, height },
    color,
    velocity,
    startX: x,
    groundLevel,
    gap,
    texture,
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

const drawObstacle = ({ shape, color, texture }) => {
  // r.DrawRectangleRec(shape, color);
  r.DrawTextureEx(
    texture,
    { x: shape.x - 20, y: shape.y - 20 },
    0,
    0.06,
    r.WHITE,
  );
};

const drawObstacles = (obstacles) => {
  for (const obstacle of obstacles) {
    drawObstacle(obstacle);
  }
};

module.exports = {
  loadTextures,
  createObstacle,
  drawObstacle,
  drawObstacles,
  updateObstacles,
};
