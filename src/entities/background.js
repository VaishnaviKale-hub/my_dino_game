const r = require("raylib");

const createBackground = (screen, ground) => {
  const { shape } = ground;

  let dayProgress = 0;
  const daySpeed = 1 / 60;

  const center = {
    x: shape.x + shape.width / 2,
    y: shape.y,
  };

  const radius = screen.width / 2;

  const stars = generateStars(40, screen, shape.y);
  const clouds = generateClouds(30, screen, shape.y);
  const soil = generateSoil(50, screen, shape.y);

  const sun = {
    x: 0,
    y: shape.y,
    radius: 30,
  };

  const moon = {
    x: screen.width,
    y: shape.y,
    radius: 30,
  };

  const updateSun = () => {
    const angle = Math.PI * 2 * dayProgress;

    sun.x = center.x - Math.cos(angle) * radius;
    sun.y = center.y - Math.sin(angle) * radius;
  };

  const updateMoon = () => {
    const angle = Math.PI * 2 * dayProgress + Math.PI;

    moon.x = center.x - Math.cos(angle) * radius;
    moon.y = center.y - Math.sin(angle) * radius;
  };

  const isNewDayStarted = () => {
    return dayProgress >= 1;
  };

  const update = (dt) => {
    dayProgress += daySpeed * dt;

    if (isNewDayStarted()) {
      dayProgress = 0;
    }

    updateSun();
    updateMoon();
  };

  const getDaylight = () => {
    const angle = dayProgress * Math.PI * 2;

    return Math.max(0, Math.sin(angle));
  };

  return {
    stars,
    clouds,
    soil,
    center,
    radius,
    sun,
    moon,

    update,
    getDaylight,
  };
};

const generateSoil = (total, screen, groundY) => {
  const soil = [];

  for (let count = 0; count < total; count++) {
    const x = r.GetRandomValue(0, screen.width);
    const y = r.GetRandomValue(groundY, screen.height);
    const width = r.GetRandomValue(5, 15);
    const height = r.GetRandomValue(2, 10);

    soil.push({
      x,
      y,
      width,
      height,
    });
  }

  return soil;
};

const generateStars = (count, screen, groundY) => {
  const stars = [];
  const { width } = screen;

  for (let i = 0; i < count; i++) {
    const x = Math.random() * width;
    const y = Math.random() * groundY - 100;

    stars.push({
      x,
      y,
    });
  }

  return stars;
};

const generateClouds = (count, screen, groundY) => {
  const clouds = [];
  const { width } = screen;

  for (let i = 0; i < count; i++) {
    const x = Math.random() * width;
    const y = Math.random() * groundY - 100;

    clouds.push({
      x,
      y,
    });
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

const getSunColor = (daylight) => {
  return {
    r: 255,
    g: 140 + daylight * 115,
    b: daylight * 80,
    a: 255,
  };
};

const getSkyColor = (daylight) => {
  return {
    r: 20 + daylight * 115,
    g: 35 + daylight * 170,
    b: 70 + daylight * 165,
    a: 255,
  };
};

module.exports = {
  createBackground,
  generateStars,
  generateClouds,
  generateSoil,
  getCloudColor,
  getSkyColor,
  getSunColor,
};
