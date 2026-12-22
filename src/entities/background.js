const r = require("raylib");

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
  const night = {
    r: 20,
    g: 35,
    b: 70,
  };

  const day = {
    r: 135,
    g: 205,
    b: 235,
  };

  return {
    r: Math.round(night.r + (day.r - night.r) * daylight),
    g: Math.round(night.g + (day.g - night.g) * daylight),
    b: Math.round(night.b + (day.b - night.b) * daylight),
    a: 255,
  };
};

const drawCloud = (x, y, color) => {
  r.DrawCircle(x, y, 15, color);
  r.DrawCircle(x + 20, y - 5, 20, color);
  r.DrawCircle(x + 40, y, 15, color);
  r.DrawRectangle(x, y, 40, 15, color);
};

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

  const drawSoil = () => {
    soil.forEach((element) => {
      r.DrawRectangleRec(element, r.BROWN);
    });
  };

  const drawStars = (daylight) => {
    const alpha = 255 * (1 - daylight);

    const color = {
      r: 255,
      g: 255,
      b: 255,
      a: alpha,
    };

    stars.forEach((element) => {
      r.DrawCircle(element.x, element.y, 2, color);
    });
  };

  const drawClouds = (color) => {
    clouds.forEach((element) => {
      drawCloud(element.x, element.y, color);
    });
  };

  const getDaylight = () => {
    const angle = dayProgress * Math.PI * 2;

    return Math.max(0, Math.sin(angle));
  };

  const drawSun = (daylight) => {
    const color = getSunColor(daylight);

    r.DrawCircle(sun.x, sun.y, sun.radius, color);
  };

  const drawMoon = () => {
    r.DrawCircle(moon.x, moon.y, moon.radius, r.WHITE);
  };

  const draw = () => {
    const daylight = getDaylight();

    const skyColor = getSkyColor(daylight);
    const cloudColor = getCloudColor(daylight);

    r.ClearBackground(skyColor);

    drawStars(daylight);
    drawMoon();
    drawSun(daylight);
    drawClouds(cloudColor);

    ground.draw();
    drawSoil();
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

  return {
    stars,
    clouds,
    soil,
    center,
    radius,
    sun,
    moon,
    draw,
    update,
    getDaylight,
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
