const r = require("raylib");
const { angleToRadian } = require("./geometry");

const createBackground = (screen, ground) => {
  const { shape } = ground;

  return {
    dayProgress: 0,
    daySpeed: 1 / 37,

    stars: generateStars(30, screen, shape.y),
    clouds: generateClouds(20, screen, shape.y),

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

const toggleDayNight = (background) => {
  background.isNight = !background.isNight;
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
    const y = Math.random() * groundY - 200;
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

const updateSun = (sun, center, radius, progress) => {
  const angle = Math.PI * 2 * progress;

  sun.x = center.x - Math.cos(angle) * radius;
  sun.y = center.y - Math.sin(angle) * radius;
};

const updateMoon = (moon, center, radius, progress) => {
  const angle = Math.PI * 2 * progress + Math.PI;

  moon.x = center.x - Math.cos(angle) * radius;
  moon.y = center.y - Math.sin(angle) * radius;
};

const updateBackground = (background, dt) => {
  background.dayProgress += background.daySpeed * dt;

  if (background.dayProgress >= 1) {
    background.dayProgress -= 1;
  }

  updateSun(
    background.sun,
    background.center,
    background.radius,
    background.dayProgress,
  );

  updateMoon(
    background.moon,
    background.center,
    background.radius,
    background.dayProgress,
  );
};

const drawSun = (sun) => {
  r.DrawCircle(sun.x, sun.y, sun.radius, r.YELLOW);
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

const getDaylight = (progress) => {
  const angle = progress * Math.PI * 2;

  return Math.max(0, Math.sin(angle));
};

const drawBackground = (background) => {
  const { stars, clouds, sun, moon, isNight, center, radius, dayProgress } =
    background;

  const skyColor = getSkyColor(sun, center.y, radius);
  const daylight = getDaylight(dayProgress);
  const cloudColor = getCloudColor(daylight);
  r.ClearBackground(skyColor);

  drawMoon(moon);
  drawSun(sun);
  drawStars(stars, 3, daylight);
  drawClouds(clouds, cloudColor);
};

module.exports = {
  createBackground,
  generateStars,
  drawBackground,
  updateBackground,
  toggleDayNight,
};
