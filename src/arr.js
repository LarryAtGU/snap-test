const arrDouble = (arr) => arr.map((i) => 2 * i);
const arrTotal = (arr) => arr.reduce((a, c) => a + c, 0);
const arrOdd = (arr) => arr.filter((i) => i % 2);

module.exports = { arrDouble, arrTotal, arrOdd };
