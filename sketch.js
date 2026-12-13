const r = require("raylib");
const g = require("./ground.js");
const d = require("./dino.js");
const o = require("./obstacle.js");
const b = require("./background.js");
const { handleInput, restartGame } = require("./game.js");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { width: 1000, height: 800, fps: 100 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Dino");
  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();
  o.loadTextures();

  const gravity = { x: 0, y: 2050 };
  const ground = g.createGround(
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

  const background = b.createBackground(screen, ground);

  const dino = d.createDino(100, ground.shape.y, 32, 64, r.DARKGREEN, -700);
  const obstacles = [o.createObstacle(screen.width, ground.shape.y)];

  const game = {
    isGameOver: false,
    restart: {
      x: screen.width / 2.5,
      y: screen.height / 2,
      width: 180,
      height: 50,
    },
    score: 0,
    bgm: r.LoadMusicStream("sounds/game.ogg"),
    gameOverSound: r.LoadSound("sounds/game_over.wav"),
  };

  r.PlayMusicStream(game.bgm);

  return { screen, background, ground, dino, obstacles, gravity, game };
};

const updateGame = (world) => {
  const { screen, ground, dino, gravity, obstacles, game, background } = world;
  const deltaTime = r.GetFrameTime();

  if (d.isDinoCollide(dino.shape, obstacles)) {
    game.isGameOver = true;
    r.PlaySound(game.gameOverSound);
    return;
  }

  b.updateBackground(background, deltaTime, screen, ground);

  r.UpdateMusicStream(game.bgm);

  d.updateDino(dino, gravity, deltaTime);
  o.updateObstacles(obstacles, deltaTime, game);
};

const update = (world) => {
  if (world.game.isGameOver) return;
  handleInput(world.dino.jumpConfig);
  updateGame(world);
};

const drawDebug = (score) => {
  r.DrawText(
    `Score: ${score}`,
    r.GetScreenWidth() - (r.MeasureText(`Score: ${score}`, 40) + 30),
    r.GetScreenHeight() - 50,
    40,
    r.BLACK,
  );
};

const drawStatus = (game, screen) => {
  if (!game.isGameOver) return;

  r.DrawText("GAME OVER!", screen.width / 5, screen.height / 3, 100, r.RED);
  r.DrawRectangleRec(game.restart, r.WHITE);
  r.DrawRectangleLinesEx(game.restart, 5, r.BLACK);
  r.DrawText("Restart", game.restart.x + 10, game.restart.y + 5, 40, r.BLACK);
};

const draw = (world) => {
  const { dino, game, ground, obstacles, screen, background } = world;

  r.BeginDrawing();
  b.drawBackground(background, ground);

  d.drawDino(dino);
  o.drawObstacles(obstacles);

  drawDebug(game.score);

  if (game.isGameOver) {
    drawStatus(game, screen);
    restartGame(world);
  }

  r.EndDrawing();
};

const teardown = (game) => {
  r.UnloadSound(game.gameOverSound);
  r.UnloadMusicStream(game.bgm);
  r.CloseAudioDevice();
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
