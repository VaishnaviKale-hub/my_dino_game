const r = require("raylib");
const { isJumpTriggered } = require("../inputs");

const isOverlap = (range1Start, range1End, range2Start, range2End) => {
  return (
    range1Start < range2Start + range2End &&
    range1Start + range1End > range2Start
  );
};

const checkCollisionWithDino = (dino, obs) => {
  return (
    isOverlap(dino.x, dino.width, obs.x, obs.width) &&
    isOverlap(dino.y, dino.height, obs.y, obs.height)
  );
};

const createDino = (x, ground, width, height, color, jumpVelocity) => {
  const shape = {
    x,
    y: ground.getAbovePoint(height),
    width,
    height,
  };

  const jumpConfig = {
    posY: shape.y,
    velocity: { x: 0, y: 0 },
    jumpVelocity: { x: 0, y: jumpVelocity },
    isJumping: false,
  };

  const texture = r.LoadTexture("./src/assets/tall_dino.png");

  const drawDino = () => {
    r.DrawTextureEx(
      texture,
      { x: shape.x - 20, y: shape.y - 20 },
      0,
      0.07,
      r.WHITE,
    );
  };

  const makeJump = () => {
    if (!jumpConfig.isJumping) {
      jumpConfig.isJumping = true;

      jumpConfig.velocity.x = jumpConfig.jumpVelocity.x;
      jumpConfig.velocity.y = jumpConfig.jumpVelocity.y;
    }
  };

  const handleInput = () => {
    if (isJumpTriggered()) makeJump();
  };

  const resetJump = () => {
    shape.y = jumpConfig.posY;

    jumpConfig.isJumping = false;
    jumpConfig.velocity.x = 0;
    jumpConfig.velocity.y = 0;
  };

  const jump = (gravity, dt) => {
    const { velocity } = jumpConfig;

    velocity.x += gravity.x * dt;
    velocity.y += gravity.y * dt;

    shape.x += velocity.x * dt;
    shape.y += velocity.y * dt;

    if (shape.y >= jumpConfig.posY) {
      resetJump();
    }
  };

  const update = (gravity, dt) => {
    if (jumpConfig.isJumping) {
      jump(gravity, dt);
    }
  };

  const isCollide = (obstacles) => {
    for (const obstacle of obstacles) {
      if (checkCollisionWithDino(shape, obstacle.shape)) {
        return true;
      }
    }

    return false;
  };

  return {
    shape,
    color,
    texture,
    drawDino,
    handleInput,
    makeJump,
    update,
    isCollide,
  };
};

module.exports = {
  createDino,
};
