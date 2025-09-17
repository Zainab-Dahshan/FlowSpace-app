const { sum } = require('./example'); // Adjust the import based on your application logic

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});