const r = require("raylib");
const { drawGround } = require("./ground");

const createBackground = (screen, ground) => {
  const { shape } = ground;

  return {
    dayProgress: 0,
    daySpeed: 1 / 60,

    stars: generateStars(40, screen, shape.y),
    clouds: generateClouds(30, screen, shape.y),
    soil: generateSoil(50, screen, shape.y),

    center: {
      x: shape.x + shape.width / 2,
      y: shape.y,
    },

    radius: screen.width / 2,

    sun: {
      x: 0,
      y: shape.y,
      radius: 30,
    },

    moon: {
      x: screen.width,
      y: shape.y,
      radius: 30,
    },
  };
};

const generateSoil = (total, screen, groundY) => {
  const soil = [];
  for (let count = 0; count < total; count++) {
    const x = r.GetRandomValue(0, screen.width);
    const y = r.GetRandomValue(groundY, screen.height);
    const width = r.GetRandomValue(5, 15);
    const height = r.GetRandomValue(2, 10);

    soil.push({ x, y, width, height });
  }
  return soil;
};

const drawSoil = (soil, color) => {
  soil.forEach((element) => {
    r.DrawRectangleRec(element, color);
  });
};

const generateStars = (count, screen, groundY) => {
  const clouds = [];
  const { width } = screen;

  for (let i = 0; i < count; i++) {
    const x = Math.random() * width;
    const y = Math.random() * groundY - 100;
    clouds.push({ x, y });
  }
  return clouds;
};

const drawStars = (stars, radius, daylight) => {
  const alpha = 255 * (1 - daylight);

  const color = {
    r: 255,
    g: 255,
    b: 255,
    a: alpha,
  };

  for (const star of stars) {
    r.DrawCircle(star.x, star.y, radius, color);
  }
};

const generateClouds = (count, screen, groundY) => {
  const clouds = [];
  const { width } = screen;

  for (let i = 0; i < count; i++) {
    const x = Math.random() * width;
    const y = Math.random() * groundY - 100;
    clouds.push({ x, y });
  }
  return clouds;
};

const getCloudColor = (daylight) => {
  const brightness = 80 + daylight * 175;

  return {
    r: brightness,
    g: brightness,
    b: brightness,
    a: 255,
  };
};

const drawCloud = (x, y, color) => {
  r.DrawCircle(x, y, 15, color);
  r.DrawCircle(x + 20, y - 5, 20, color);
  r.DrawCircle(x + 40, y, 15, color);
  r.DrawRectangle(x, y, 40, 15, color);
};

const drawClouds = (clouds, color) => {
  for (const cloud of clouds) {
    drawCloud(cloud.x, cloud.y, color);
  }
};

const updateSun = (sun, center, radius, dayProgress) => {
  const angle = Math.PI * 2 * dayProgress;

  sun.x = center.x - Math.cos(angle) * radius;
  sun.y = center.y - Math.sin(angle) * radius;
};

const updateMoon = (moon, center, radius, dayProgress) => {
  const angle = Math.PI * 2 * dayProgress + Math.PI;

  moon.x = center.x - Math.cos(angle) * radius;
  moon.y = center.y - Math.sin(angle) * radius;
};

const isnewDayStarted = (dayProgress) => {
  return dayProgress >= 1;
};

const updateBackground = (background, dt) => {
  const { sun, moon, daySpeed, center, radius } = background;
  background.dayProgress += daySpeed * dt;

  if (isnewDayStarted(background.dayProgress)) {
    background.dayProgress = 0;
  }

  updateSun(sun, center, radius, background.dayProgress);

  updateMoon(moon, center, radius, background.dayProgress);
};

const getSunColor = (daylight) => {
  const red = 255;
  const green = 140 + daylight * 115;
  const blue = daylight * 80;

  return {
    r: red,
    g: green,
    b: blue,
    a: 255,
  };
};

const drawSun = (sun, daylight) => {
  const color = getSunColor(daylight);

  r.DrawCircle(sun.x, sun.y, sun.radius, color);
};

const drawMoon = (moon) => {
  r.DrawCircle(moon.x, moon.y, moon.radius, r.WHITE);
};

const getSkyColor = (sun, groundY, radius) => {
  const height = (groundY - sun.y) / radius;

  const brightness = Math.max(0, Math.min(1, height));

  return {
    r: 20 + brightness * 115,
    g: 35 + brightness * 170,
    b: 70 + brightness * 165,
    a: 255,
  };
};

const getDaylight = (dayProgress) => {
  const angle = dayProgress * Math.PI * 2;

  return Math.max(0, Math.sin(angle));
};

const drawBackground = (background, ground) => {
  const { stars, clouds, soil, sun, moon, center, radius, dayProgress } =
    background;

  const skyColor = getSkyColor(sun, center.y, radius);
  const daylight = getDaylight(dayProgress);
  const cloudColor = getCloudColor(daylight);
  r.ClearBackground(skyColor);

  drawStars(stars, 2, daylight);
  drawMoon(moon);
  drawSun(sun, daylight);
  drawClouds(clouds, cloudColor);
  drawGround(ground);
  drawSoil(soil, r.BROWN);
};

module.exports = {
  createBackground,
  generateStars,
  drawBackground,
  updateBackground,
};
