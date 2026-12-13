const r = require("raylib");

const createDino = (x, groundY, width, height, color, velocity) => {
  const y = groundY - height;

  return {
    shape: { x, y, width, height },
    color,
    jumpConfig: {
      posY: y,
      velocity: { x: 0, y: 0 },
      jumpVelocity: { x: 0, y: velocity },
      isJumping: false,
    },
    texture: r.LoadTexture("images/tall_dino.png"),
  };
};

const drawDino = ({ shape, color, texture }) => {
  // r.DrawRectangleRec(shape, color);
  r.DrawTextureEx(
    texture,
    { x: shape.x - 20, y: shape.y - 28 },
    10,
    0.07,
    r.WHITE,
  );
};

const makeDinoJump = (jumpConfig) => {
  const {
    velocity,
    jumpVelocity: { x, y },
  } = jumpConfig;

  if (!jumpConfig.isJumping) {
    jumpConfig.isJumping = true;
    velocity.x = x;
    velocity.y = y;
  }
};

const updateDino = (dino, gravity, dt) => {
  const { jumpConfig } = dino;
  if (jumpConfig.isJumping) {
    jumpDino(dino, gravity, dt);
  }
};

const resetJumpConfig = (dino) => {
  const {
    shape,
    jumpConfig,
    jumpConfig: { velocity },
  } = dino;

  shape.y = jumpConfig.posY;
  jumpConfig.isJumping = false;
  velocity.x = 0;
  velocity.y = 0;
};

const jumpDino = (dino, gravity, deltaTime) => {
  const {
    shape,
    jumpConfig,
    jumpConfig: { velocity },
  } = dino;

  velocity.x += gravity.x * deltaTime;
  velocity.y += gravity.y * deltaTime;

  shape.x += velocity.x * deltaTime;
  shape.y += velocity.y * deltaTime;

  if (shape.y >= jumpConfig.posY) resetJumpConfig(dino);
};

const isOverlap = (range1Start, range1End, range2Start, range2End) => {
  return (
    range1Start < range2Start + range2End &&
    range1Start + range1End > range2Start
  );
};

const checkCollisionRecs = (rec1, rec2) => {
  return (
    isOverlap(rec1.x, rec1.width, rec2.x, rec2.width) &&
    isOverlap(rec1.y, rec1.height, rec2.y, rec2.height)
  );
};

const isDinoCollide = (dino, obstacles) => {
  for (const obstacle of obstacles) {
    if (checkCollisionRecs(dino, obstacle.shape)) return true;
  }

  return false;
};

module.exports = {
  createDino,
  drawDino,
  makeDinoJump,
  updateDino,
  checkCollisionRecs,
  isDinoCollide,
};
