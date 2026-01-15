import { sum, divide, isEven, average } from "../src/math.js";

describe("sum", () => {
  beforeEach(() => {
    console.log("New test started!");
  });

  it("Додавання додатних чисел", () => {
    expect(sum(2, 2)).toBe(4);
  });

  it("Додавання від'ємних чисел", () => {
    expect(sum(-1, -4)).toBe(-5);
  });
});

describe("divide", () => {
  beforeEach(() => {
    console.log("New test started!");
  });

  it("Коректне ділення", () => {
    expect(divide(10, 2)).toBe(5);
  });

  it("Викидання помилки при діленні на 0", () => {
    expect(() => divide(10, 0)).toThrow();
  });
});

describe("isEven", () => {
  beforeEach(() => {
    console.log("New test started!");
  });

  it("Повертає true для парних чисел", () => {
    expect(isEven(4)).toBeTrue();
  });

  it("Повертає false для непарних", () => {
    expect(isEven(5)).toBeFalse();
  });
});

describe("average", () => {
  it("Підрахунок середнього значення", () => {
    expect(average([1, 2, 3])).toBe(2);
  });

  it("Викидання помилки порожнього масиву", () => {
    expect(() => average([])).toThrow();
  });
});
