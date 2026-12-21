const r = require("raylib");

const {
  getCloudColor,
  getSkyColor,
  getSunColor,
} = require("../entities/background");

const drawSoil = (soil, color) => {
  soil.forEach((element) => {
    r.DrawRectangleRec(element, color);
  });
};

const drawStars = (stars, radius, daylight) => {
  const alpha = 255 * (1 - daylight);

  const color = {
    r: 255,
    g: 255,
    b: 255,
    a: alpha,
  };

  stars.forEach((element) => {
    r.DrawCircle(element.x, element.y, radius, color);
  });
};

const drawCloud = (x, y, color) => {
  r.DrawCircle(x, y, 15, color);
  r.DrawCircle(x + 20, y - 5, 20, color);
  r.DrawCircle(x + 40, y, 15, color);
  r.DrawRectangle(x, y, 40, 15, color);
};

const drawClouds = (clouds, color) => {
  clouds.forEach((element) => {
    drawCloud(element.x, element.y, color);
  });
};

const drawSun = (sun, daylight) => {
  const color = getSunColor(daylight);

  r.DrawCircle(sun.x, sun.y, sun.radius, color);
};

const drawMoon = (moon) => {
  r.DrawCircle(moon.x, moon.y, moon.radius, r.WHITE);
};

const drawBackground = (background, ground) => {
  const { stars, clouds, soil, sun, moon } = background;

  const daylight = background.getDaylight();

  const skyColor = getSkyColor(daylight);
  const cloudColor = getCloudColor(daylight);

  r.ClearBackground(skyColor);

  drawStars(stars, 2, daylight);
  drawMoon(moon);
  drawSun(sun, daylight);
  drawClouds(clouds, cloudColor);

  ground.draw();
  drawSoil(soil, r.BROWN);
};

module.exports = { drawBackground };
