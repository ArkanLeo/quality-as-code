import { add, subtract, multiply, divide } from "./calculator.js";

describe("calculator", () => {
  test("add soma dois números", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("subtract subtrai dois números", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test("multiply multiplica dois números", () => {
    expect(multiply(4, 3)).toBe(12);
  });

  test("divide divide dois números", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("divide lança erro ao dividir por zero", () => {
    expect(() => divide(10, 0)).toThrow("Divisão por zero não é permitida");
  });
});
