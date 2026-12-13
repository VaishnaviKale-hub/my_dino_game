const r = require("raylib");
const g = require("./ground.js");
const d = require("./dino.js");
const o = require("./obstacle.js");
const {
  createBackground,
  drawBackground,
  updateBackground,
} = require("./background.js");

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

  const background = createBackground(screen, ground);

  const dino = d.createDino(100, ground.shape.y, 32, 64, r.DARKGREEN, -700);
  const obstacles = [o.createObstacle(screen.width, ground.shape.y)];

  const game = {
    isGameOver: false,
    score: 0,
    bgm: r.LoadMusicStream("sounds/dinoJump.ogg"),
  };
  r.PlayMusicStream(game.bgm);

  return { screen, background, ground, dino, obstacles, gravity, game };
};

const isAnyPressed = (...keys) => {
  for (const key of keys) {
    if (r.IsKeyPressed(key)) return true;
  }
};

const isjumpTriggered = () => isAnyPressed(r.KEY_SPACE, r.KEY_W, r.KEY_UP);

const handleInput = (jumpConfig) => {
  if (isjumpTriggered()) d.makeDinoJump(jumpConfig);
};

const updateGame = (world) => {
  const { screen, ground, dino, gravity, obstacles, game, background } = world;
  const deltaTime = r.GetFrameTime();

  if (d.isDinoCollide(dino.shape, obstacles)) {
    game.isGameOver = true;
    return;
  }

  updateBackground(background, deltaTime, screen, ground);

  r.UpdateMusicStream(game.bgm);

  d.updateDino(dino, gravity, deltaTime);
  o.updateObstacles(obstacles, deltaTime, game);
};

const update = (world) => {
  handleInput(world.dino.jumpConfig);
  updateGame(world);
};

const drawDebug = (dino, gravity, score) => {
  const color = r.BLACK;
  const {
    jumpConfig,
    jumpConfig: { jumpVelocity },
  } = dino;
  const height = jumpVelocity.y ** 2 / (2 * gravity.y);

  r.DrawText(`gravity: ${gravity.y}`, 20, 600, 20, color);
  r.DrawText(`height: ${height}`, 650, 600, 20, color);
  r.DrawText(
    `current velocity: ${Math.floor(jumpConfig.velocity.y)}`,
    20,
    650,
    20,
    color,
  );
  r.DrawText(`Score: ${score}`, 650, 650, 20, color);
};

const drawStatus = (game, screenWidth) => {
  if (!game.isGameOver) return;
  r.DrawText("GAME OVER!", screenWidth / 3, 50, 40, r.RED);
};

const draw = (world) => {
  const { dino, gravity, game, ground, obstacles, screen, background } = world;

  r.BeginDrawing();
  drawBackground(background);
  g.drawGround(ground);
  d.drawDino(dino);
  o.drawObstacles(obstacles);

  drawDebug(dino, gravity, game.score, background);
  drawStatus(game, screen.width);

  r.EndDrawing();
};

const teardown = (game) => {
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
