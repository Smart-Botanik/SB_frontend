import { describe, it, expect } from "vitest";

import { cleanUpObject } from "../cleanUpObject";

describe("cleanUpObject", () => {
  it("должен удалять поля со значением undefined", () => {
    const input = {
      a: 1,
      b: undefined,
      c: "test",
      d: undefined,
    };

    const result = cleanUpObject(input); // ?

    expect(result).toEqual({
      a: 1,
      c: "test",
    });
    expect(result).not.toHaveProperty("b"); //
    expect(result).not.toHaveProperty("d");
  });

  it("должен удалять пустые строки", () => {
    const input = {
      a: "non-empty",
      b: "",
      c: "   ",
      d: 42,
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({
      a: "non-empty",
      c: "   ", // пробелы не считаются пустой строкой
      d: 42,
    });
    expect(result).not.toHaveProperty("b");
  });

  it("должен сохранять числа", () => {
    const input = {
      dayOrder: 1,
      weekOrder: 2,
      height: 100,
      humidity: 50,
      lightSchedule: 12,
      zero: 0,
      negative: -5,
      float: 3.14,
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({
      dayOrder: 1,
      weekOrder: 2,
      height: 100,
      humidity: 50,
      lightSchedule: 12,
      zero: 0,
      negative: -5,
      float: 3.14,
    });
  });

  it("должен сохранять массивы", () => {
    const input = {
      tags: ["tag1", "tag2", "tag3"],
      watering: [
        { id: "1", value: 100 },
        { id: "2", value: 200 },
      ],
      emptyArray: [],
      numbers: [1, 2, 3],
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({
      tags: ["tag1", "tag2", "tag3"],
      watering: [
        { id: "1", value: 100 },
        { id: "2", value: 200 },
      ],
      emptyArray: [],
      numbers: [1, 2, 3],
    });
  });

  it("должен сохранять объекты и рекурсивно очищать их", () => {
    const input = {
      temperature: {
        value: 25,
        unit: "celsius",
        empty: undefined,
        emptyStr: "",
      },
      solution: {
        ph: {
          value: 6.5,
          undefinedField: undefined,
        },
        tds: {
          value: 1000,
          emptyStr: "",
        },
      },
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({
      temperature: {
        value: 25,
        unit: "celsius",
      },
      solution: {
        ph: {
          value: 6.5,
        },
        tds: {
          value: 1000,
        },
      },
    });
    expect(result.temperature).not.toHaveProperty("empty");
    expect(result.temperature).not.toHaveProperty("emptyStr");
    expect(result.solution?.ph).not.toHaveProperty("undefinedField");
    expect(result.solution?.tds).not.toHaveProperty("emptyStr");
  });

  it("должен удалять объекты, которые после очистки стали пустыми", () => {
    const input = {
      validField: "value",
      emptyObject: {
        undefinedField: undefined,
        emptyStr: "",
      },
      partiallyEmpty: {
        valid: "value",
        empty: undefined,
      },
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({
      validField: "value",
      partiallyEmpty: {
        valid: "value",
      },
    });
    expect(result).not.toHaveProperty("emptyObject");
  });

  it("должен обрабатывать сложные структуры как в mapFormToDto", () => {
    const input = {
      title: "Test Note",
      description: "",
      dayOrder: 1,
      weekOrder: 2,
      height: 100,
      humidity: 50,
      lightSchedule: 12,
      temperature: {
        value: 25,
        unit: "celsius",
        empty: undefined,
      },
      watering: [
        {
          drainage: {
            ph: { value: 6.5 },
            tds: { value: 1000 },
            empty: undefined,
          },
          solution: {
            ph: { value: 6.0 },
            emptyStr: "",
          },
          nutrients: [
            {
              nutrient_amount: {
                value: 10,
                unit: "ml",
              },
              product: "product-id",
            },
          ],
        },
      ],
      tags: ["tag1", "tag2"],
      undefinedField: undefined,
      emptyString: "",
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({
      title: "Test Note",
      dayOrder: 1,
      weekOrder: 2,
      height: 100,
      humidity: 50,
      lightSchedule: 12,
      temperature: {
        value: 25,
        unit: "celsius",
      },
      watering: [
        {
          drainage: {
            ph: { value: 6.5 },
            tds: { value: 1000 },
          },
          solution: {
            ph: { value: 6.0 },
          },
          nutrients: [
            {
              nutrient_amount: {
                value: 10,
                unit: "ml",
              },
              product: "product-id",
            },
          ],
        },
      ],
      tags: ["tag1", "tag2"],
    });
    expect(result).not.toHaveProperty("description");
    expect(result).not.toHaveProperty("undefinedField");
    expect(result).not.toHaveProperty("emptyString");
    expect(result.temperature).not.toHaveProperty("empty");
    expect(result.watering?.[0]?.drainage).not.toHaveProperty("empty");
    expect(result.watering?.[0]?.solution).not.toHaveProperty("emptyStr");
  });

  it("должен сохранять булевы значения", () => {
    const input = {
      isActive: true,
      isDeleted: false,
      undefinedField: undefined,
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({
      isActive: true,
      isDeleted: false,
    });
  });

  it("должен сохранять null значения", () => {
    const input = {
      nullable: null,
      undefinedField: undefined,
      value: "test",
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({
      nullable: null,
      value: "test",
    });
  });

  it("должен возвращать тот же объект для массивов", () => {
    const input = [1, 2, 3];

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = cleanUpObject(input as any);

    expect(result).toEqual([1, 2, 3]);
  });

  it("должен возвращать тот же объект для null", () => {
    const input = null;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = cleanUpObject(input as any);

    expect(result).toBeNull();
  });

  it("должен обрабатывать пустой объект", () => {
    const input = {};

    const result = cleanUpObject(input);

    expect(result).toEqual({});
  });

  it("должен обрабатывать объект только с undefined и пустыми строками", () => {
    const input = {
      a: undefined,
      b: "",
      c: undefined,
    };

    const result = cleanUpObject(input);

    expect(result).toEqual({});
    expect(Object.keys(result)).toHaveLength(0);
  });
});
