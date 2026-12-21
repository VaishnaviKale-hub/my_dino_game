const r = require("raylib");

const { createDino } = require("./entities/dino.js");
const { createObstacle, updateObstacles } = require("./entities/obstacle.js");
const { createGround } = require("./entities/ground.js");
const { isRestartButtonClicked } = require("./inputs.js");
const { createBackground } = require("./entities/background.js");

const createGame = (screen) => {
  const gravity = { x: 0, y: 2050 };
  const ground = createGround(
    0,
    screen.height - screen.height / 3,
    screen.width,
    500,
    {
      r: 235,
      g: 193,
      b: 120,
      a: 255,
    },
  );

  const background = createBackground(screen, ground);

  const dino = createDino(100, ground, 32, 64, r.DARKGREEN, -700);
  const obstacles = [createObstacle(screen.width, ground)];

  const game = {
    isGameOver: false,
    restart: {
      x: screen.width / 2.5,
      y: screen.height / 2,
      width: 180,
      height: 50,
    },
    score: 0,
    bgm: r.LoadMusicStream("./src/sounds/game.ogg"),
    gameOverSound: r.LoadSound("./src/sounds/game_over.wav"),
  };

  return { gravity, ground, background, dino, obstacles, game };
};

const updateGame = (world) => {
  const { dino, gravity, obstacles, game, background } = world;
  const deltaTime = r.GetFrameTime();

  if (dino.isCollide(obstacles)) {
    game.isGameOver = true;
    r.PlaySound(game.gameOverSound);
    return;
  }

  background.update(deltaTime);
  r.UpdateMusicStream(game.bgm);

  dino.update(gravity, deltaTime);
  updateObstacles(obstacles, deltaTime, game);
};

const restartGame = (world) => {
  const { game } = world;
  if (!isRestartButtonClicked(game.restart)) return;
  resetGame(world);
};

const resetGame = (world) => {
  world.background = createBackground(world.screen, world.ground);

  world.dino = createDino(100, world.ground, 32, 64, r.DARKGREEN, -700);
  world.obstacles = [createObstacle(world.screen.width, world.ground)];
  world.game.isGameOver = false;
  world.game.score = 0;
};

module.exports = {
  createGame,
  updateGame,
  restartGame,
};
