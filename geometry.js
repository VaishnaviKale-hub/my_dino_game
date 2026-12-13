const getRandom = (min, max) => Math.floor(Math.random() * (max - min) + min);
const angleToRadian = (angle) => angle * (Math.PI / 180);

module.exports = {
  getRandom,
  angleToRadian,
};
