const r = require("raylib");

const isAnyPressed = (...keys) => {
  for (const key of keys) {
    if (r.IsKeyPressed(key)) return true;
  }
};

const isJumpTriggered = () => isAnyPressed(r.KEY_SPACE, r.KEY_W, r.KEY_UP);

const handleInput = (dino) => {
  if (isJumpTriggered()) dino.makeJump();
};

const isRestartButtonClicked = () => {
  return isAnyPressed(r.KEY_R);
};

module.exports = {
  isAnyPressed,
  isJumpTriggered,
  handleInput,
  isRestartButtonClicked,
};
