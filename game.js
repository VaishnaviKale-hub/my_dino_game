const r = require("raylib");
const { createDino, makeDinoJump } = require("./dino");
const { createObstacle } = require("./obstacle");
const { createBackground } = require("./background");

const isAnyPressed = (...keys) => {
  for (const key of keys) {
    if (r.IsKeyPressed(key)) return true;
  }
};

const isjumpTriggered = () => isAnyPressed(r.KEY_SPACE, r.KEY_W, r.KEY_UP);

const handleInput = (jumpConfig) => {
  if (isjumpTriggered()) makeDinoJump(jumpConfig);
};

const checkCollision = (rect, mousePosition) => {
  return (
    mousePosition.x >= rect.x &&
    mousePosition.x <= rect.x + rect.width &&
    mousePosition.y >= rect.y &&
    mousePosition.y <= rect.y + rect.height
  );
};

const isRestartButtonClicked = (restart) => {
  const mousePosition = r.GetMousePosition();

  return (
    r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT) &&
    checkCollision(restart, mousePosition)
  );
};

const restartGame = (world) => {
  const { game } = world;
  if (!isRestartButtonClicked(game.restart)) return;
  resetGame(world);
};

const resetGame = (world) => {
  world.background = createBackground(world.screen, world.ground);

  world.dino = createDino(100, world.ground.shape.y, 32, 64, r.DARKGREEN, -700);
  world.obstacles = [createObstacle(world.screen.width, world.ground.shape.y)];
  world.game.isGameOver = false;
  world.game.score = 0;
};

module.exports = { handleInput, restartGame };
