const utils = require('./index');
test('add', () => {
 expect(utils.add(1, 2)).toBe(2);
});
test('Select', () => {
  expect(utils.Select(1)).toBe('first');
  expect(utils.Select(0)).toBe('second');
});