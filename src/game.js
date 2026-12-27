const r = require("raylib");

const { createDino } = require("./entities/dino.js");
const {
  createObstacle,
  updateObstacles,
  loadTextures,
} = require("./entities/obstacle.js");
const { createGround } = require("./entities/ground.js");
const { isRestartButtonClicked } = require("./inputs.js");
const { createBackground } = require("./entities/background.js");

const createGame = (screen) => {
  const gravity = {
    x: 0,
    y: 2050,
  };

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
  const textures = loadTextures();

  const dino = createDino(100, ground, 32, 64, r.DARKGREEN, -700);

  const obstacles = [createObstacle(screen.width, ground, textures)];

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

  r.PlayMusicStream(game.bgm);

  const handleDinoInput = () => {
    dino.handleInput();
  };

  const update = () => {
    const deltaTime = r.GetFrameTime();

    if (dino.isCollide(obstacles)) {
      game.isGameOver = true;
      r.PlaySound(game.gameOverSound);
      return;
    }

    background.update(deltaTime);

    r.UpdateMusicStream(game.bgm);

    dino.update(gravity, deltaTime);

    updateObstacles(obstacles, deltaTime, game, textures);
  };

  const reset = () => {
    background = createBackground(screen, ground);

    dino = createDino(100, ground, 32, 64, r.DARKGREEN, -700);

    obstacles = [createObstacle(screen.width, ground)];

    game.isGameOver = false;
    game.score = 0;
  };

  const restart = () => {
    if (!isRestartButtonClicked(game.restart)) return;

    reset();
  };

  const drawDebug = () => {
    const text = `Score: ${game.score}`;

    r.DrawText(
      text,
      r.GetScreenWidth() - (r.MeasureText(text, 40) + 30),
      r.GetScreenHeight() - 50,
      40,
      r.BLACK,
    );
  };

  const drawObstacles = () => {
    obstacles.forEach((obstacle) => {
      obstacle.draw();
    });
  };

  const drawStatus = () => {
    if (!game.isGameOver) return;

    r.DrawText("GAME OVER!", screen.width / 5, screen.height / 3, 100, r.RED);

    r.DrawRectangleRec(game.restart, r.WHITE);

    r.DrawRectangleLinesEx(game.restart, 5, r.BLACK);

    r.DrawText("Restart", game.restart.x + 10, game.restart.y + 5, 40, r.BLACK);

    r.DrawText(
      "Click R To",
      game.restart.x + 5,
      game.restart.y - 30,
      30,
      r.WHITE,
    );
  };

  const draw = () => {
    background.draw();

    dino.drawDino();

    drawObstacles();

    drawDebug();

    if (game.isGameOver) {
      drawStatus();
      restart();
    }
  };

  const isGameOver = () => game.isGameOver;

  return {
    handleDinoInput,
    update,
    draw,
    isGameOver,
  };
};

module.exports = {
  createGame,
};
