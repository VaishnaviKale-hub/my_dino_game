const r = require("raylib");

const { restartGame } = require("../game.js");
const { drawBackground } = require("./drawBackground");

const drawDebug = (score) => {
  r.DrawText(
    `Score: ${score}`,
    r.GetScreenWidth() - (r.MeasureText(`Score: ${score}`, 40) + 30),
    r.GetScreenHeight() - 50,
    40,
    r.BLACK,
  );
};

const drawObstacles = (obstacles) => {
  obstacles.forEach((obstacle) => {
    obstacle.draw(obstacle);
  });
};

const drawStatus = (game, screen) => {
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

const drawGame = (world) => {
  const { dino, game, ground, obstacles, screen, background } = world;

  drawBackground(background, ground);

  dino.drawDino();
  drawObstacles(obstacles);

  drawDebug(game.score);

  if (game.isGameOver) {
    drawStatus(game, screen);
    restartGame(world);
  }
};

module.exports = { drawGame };
