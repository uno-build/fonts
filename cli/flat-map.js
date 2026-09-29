// Node 8 has no Array.prototype.flatMap. Avoid spreading large glyph/kerning
// arrays into function arguments, which can exceed the engine's argument limit.
module.exports = function flatMap(values, map) {
  const result = [];
  for (const value of values) {
    for (const item of map(value)) result.push(item);
  }
  return result;
};
