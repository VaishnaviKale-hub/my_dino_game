const r = require("raylib");

const loadTextures = () => {
  return {
    cactus: r.LoadTexture("./src/assets/cactus.png"),
    cactusPair: r.LoadTexture("./src/assets/cactus_pair.png"),
  };
};

const createObstacle = (x, ground, textures) => {
  const width = r.GetRandomValue(16, 32);
  const height = r.GetRandomValue(32, 48);

  const shape = {
    x,
    y: ground.getAbovePoint(height),
    width,
    height,
  };

  const color = r.RED;

  const velocity = {
    x: 250,
    y: 0,
  };

  const startX = x;
  const gap = r.GetRandomValue(150, 250);

  const randomIndex = r.GetRandomValue(0, 1);

  const texture = [textures.cactus, textures.cactusPair][randomIndex];

  const draw = () => {
    r.DrawTextureEx(
      texture,
      { x: shape.x - 20, y: shape.y - 20 },
      0,
      0.06,
      r.WHITE,
    );
  };

  const update = (deltaTime) => {
    shape.x -= velocity.x * deltaTime;
  };

  const shouldCreateNew = () => {
    return shape.x <= startX - gap;
  };

  const isBoundaryTouch = () => {
    return shape.x + shape.width <= 0;
  };

  const getNextX = () => {
    return shape.x + shape.width + gap;
  };

  return {
    shape,
    color,
    texture,
    ground,

    draw,
    update,
    shouldCreateNew,
    isBoundaryTouch,
    getNextX,
  };
};

const addObstacle = (obstacles, textures) => {
  const lastObstacle = obstacles.at(-1);

  const nextX = lastObstacle.getNextX();

  obstacles.push(createObstacle(nextX, lastObstacle.ground, textures));
};

const updateObstacles = (obstacles, deltaTime, game, textures) => {
  console.log(obstacles);
  for (const obstacle of obstacles) {
    obstacle.update(deltaTime);
  }

  const lastObstacle = obstacles.at(-1);

  if (lastObstacle.shouldCreateNew()) {
    addObstacle(obstacles, textures);
  }

  const firstObstacle = obstacles[0];

  if (firstObstacle.isBoundaryTouch()) {
    game.score++;
    obstacles.shift();
  }
};

module.exports = {
  loadTextures,
  createObstacle,
  updateObstacles,
};
