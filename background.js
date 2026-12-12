const r = require("raylib");
const { angleToRadian } = require("./geometry");

const createBackground = (screen, ground) => {
  const { shape } = ground;
  return {
    isNight: false,
    stars: generateStars(30, screen, shape.y),
    clouds: generateClouds(20, screen, shape.y),
    dayStartTime: r.GetTime(),
    dayTime: 37,
    center: {
      x: shape.x + shape.width / 2,
      y: shape.y,
    },
    radius: screen.width / 2,
    sun: {
      x: 0,
      y: shape.y,
      radius: 30,
      angle: 180,
      speed: 5,
    },
    moon: {
      x: screen.width,
      y: shape.y,
      radius: 30,
      angle: 180,
      speed: 5,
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

const drawStars = (stars, radius) => {
  for (const star of stars) {
    r.DrawCircle(star.x, star.y, radius, r.WHITE);
  }
};

const generateClouds = (count, screen, groundY) => {
  const stars = [];
  const { width } = screen;
  for (let i = 0; i < count; i++) {
    const x = Math.random() * width;
    const y = Math.random() * groundY - 200;
    stars.push({ x, y });
  }
  return stars;
};

const drawCloud = (x, y, color) => {
  r.DrawCircle(x, y, 15, color);
  r.DrawCircle(x + 20, y - 5, 20, color);
  r.DrawCircle(x + 40, y, 15, color);
  r.DrawRectangle(x, y, 40, 15, color);
};

const drawBigCloud = (x, y, color) => {
  r.DrawCircle(x, y, 30, color);
  r.DrawRectangleRounded(
    { x: x - 50, y: y - 7, width: 100, height: 40 },
    3,
    3,
    color,
  );
};

const drawClouds = (clouds, color) => {
  for (const cloud of clouds) {
    drawCloud(cloud.x, cloud.y, color);
    // drawBigCloud(cloud.x, cloud.y, color);
  }
};

const updateSun = (sun, center, radius, dt) => {
  sun.angle -= sun.speed * dt;
  sun.x = center.x - Math.cos(angleToRadian(sun.angle)) * radius;
  sun.y = center.y - Math.sin(angleToRadian(sun.angle)) * radius;
};

const updateMoon = (moon, center, radius, dt) => {
  moon.angle -= moon.speed * dt;
  moon.x = center.x - Math.cos(angleToRadian(moon.angle)) * radius;
  moon.y = center.y + Math.sin(angleToRadian(moon.angle)) * radius;
};

const updateBackground = (background, dt, screen, ground) => {
  const { sun, moon, center, radius } = background;

  if (r.GetTime() - background.dayStartTime >= background.dayTime) {
    background.dayStartTime = r.GetTime();
    toggleDayNight(background);
  }

  updateSun(sun, center, radius, dt);
  updateMoon(moon, center, radius, dt);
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

const drawBackground = (background) => {
  const { stars, clouds, sun, moon, isNight, center, radius } = background;

  const skyColor = getSkyColor(sun, center.y, radius);
  r.ClearBackground(skyColor);

  if (isNight) {
    drawMoon(moon);
    drawStars(stars, 3);
    drawClouds(clouds, r.GRAY);
  } else {
    drawSun(sun);
    drawClouds(clouds, r.WHITE);
  }
};

module.exports = {
  createBackground,
  generateStars,
  drawBackground,
  updateBackground,
  toggleDayNight,
};
