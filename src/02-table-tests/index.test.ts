import { simpleCalculator, Action } from './index';

describe('simpleCalculator', () => {
  const validOperationCases = [
    { a: 5, b: 3, action: Action.Add, expected: 8 },
    { a: 10, b: 4, action: Action.Subtract, expected: 6 },
    { a: 7, b: 6, action: Action.Multiply, expected: 42 },
    { a: 15, b: 3, action: Action.Divide, expected: 5 },
    { a: 2, b: 8, action: Action.Exponentiate, expected: 256 },
    { a: 0, b: 5, action: Action.Add, expected: 5 },
    { a: -5, b: 3, action: Action.Add, expected: -2 },
    { a: 10, b: -4, action: Action.Subtract, expected: 14 },
    { a: -2, b: 3, action: Action.Multiply, expected: -6 },
    { a: 8, b: 2, action: Action.Divide, expected: 4 },
    { a: 3, b: 0, action: Action.Exponentiate, expected: 1 },
  ];

  test.each(validOperationCases)(
    'should perform $action operation: $a $action $b = $expected',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    },
  );

  const invalidActionCases = [
    { a: 5, b: 3, action: '%' },
    { a: 5, b: 3, action: '&' },
    { a: 5, b: 3, action: '=' },
    { a: 5, b: 3, action: null },
    { a: 5, b: 3, action: undefined },
  ];

  test.each(invalidActionCases)(
    'should return null for invalid action: $action',
    ({ a, b, action }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBeNull();
    },
  );

  const invalidArgumentsCases = [
    { a: '5', b: 3, action: Action.Add },
    { a: 5, b: '3', action: Action.Add },
    { a: null, b: 3, action: Action.Add },
    { a: 5, b: undefined, action: Action.Add },
    { a: true, b: 3, action: Action.Add },
    { a: 5, b: false, action: Action.Add },
    { a: [], b: 3, action: Action.Add },
    { a: 5, b: {}, action: Action.Add },
  ];

  test.each(invalidArgumentsCases)(
    'should return null for invalid arguments: a=$a, b=$b',
    ({ a, b, action }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBeNull();
    },
  );
});
