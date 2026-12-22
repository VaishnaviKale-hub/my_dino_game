const r = require("raylib");

const { createGame } = require("./src/game.js");

const setup = () => {
  const screen = {
    width: 1000,
    height: 800,
    fps: 200,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Dino");

  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();

  return createGame(screen);
};

const loop = (game) => {
  while (!r.WindowShouldClose()) {
    if (!game.isGameOver()) {
      game.handleDinoInput();
      game.update();
    }

    r.BeginDrawing();

    game.draw();

    r.EndDrawing();
  }
};

const main = () => {
  const game = setup();

  loop(game);

  r.CloseAudioDevice();
  r.CloseWindow();
};

main();
