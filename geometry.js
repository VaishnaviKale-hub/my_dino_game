const getRandom = (min, max) => Math.ceil(Math.random() * (max - min) + min);
const angleToRadian = (angle) => angle * (Math.PI / 180);

module.exports = {
  getRandom,
  angleToRadian,
};
