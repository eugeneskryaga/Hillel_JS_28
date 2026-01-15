import { createUser, filterAdults, getUserNames } from "../src/user.js";

const testName = "Eugene";
const testAge = 23;
const testUsers = [
  createUser(testName, testAge),
  createUser("Ivan", 16),
  createUser("Olha", 18),
];

describe("createUser", () => {
  it("Повертає коректний об'єкт", () => {
    expect(createUser(testName, testAge)).toEqual({
      name: testName,
      age: testAge,
      isAdult: true,
    });
  });

  it("isAdult === true для віку 18+", () => {
    expect(createUser(testName, testAge).isAdult).toBe(true);
  });

  it("Викидає помилку, якщо не передано name", () => {
    expect(() => createUser("", testAge)).toThrow();
  });
});

describe("filterAdults", () => {
  it("Повертає тільки повнолітніх користувачів", () => {
    expect(filterAdults(testUsers)).toEqual([testUsers[0], testUsers[2]]);
    expect(filterAdults(testUsers)).toContain(testUsers[0]);
    expect(filterAdults(testUsers)).toContain(testUsers[2]);
  });

  it("Повертає порожній масив, якщо немає дорослих", () => {
    expect(filterAdults([testUsers[1]])).toEqual([]);
  });
});

describe("getUserNames", () => {
  it("Повертає масив імен", () => {
    expect(getUserNames(testUsers)).toEqual(["Eugene", "Ivan", "Olha"]);
  });

  it("Працює з порожнім масивом", () => {
    expect(getUserNames([])).toEqual([]);
  });
});
