const r = require("raylib");

const { createGame, updateGame } = require("./src/game.js");
const { handleInput } = require("./src/inputs.js");
const { drawGame } = require("./src/draw/draw.js");
const { loadTextures } = require("./src/entities/obstacle.js");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { width: 1000, height: 800, fps: 100 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Dino");
  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();
  loadTextures();

  const { gravity, ground, background, dino, obstacles, game } =
    createGame(screen);

  return { screen, background, ground, dino, obstacles, gravity, game };
};

const update = (world) => {
  if (world.game.isGameOver) return;
  handleInput(world.dino);
  updateGame(world);
};

const draw = (world) => {
  r.BeginDrawing();
  drawGame(world);
  r.EndDrawing();
};

const teardown = (game) => {
  r.UnloadSound(game.gameOverSound);
  r.UnloadMusicStream(game.bgm);
  r.CloseAudioDevice();
  r.CloseWindow();
};

const loop = (world) => {
  while (running()) {
    update(world);
    draw(world);
  }
};

const main = () => {
  const world = setup();
  r.PlayMusicStream(world.game.bgm);
  loop(world);
  teardown(world.game);
};

main();
