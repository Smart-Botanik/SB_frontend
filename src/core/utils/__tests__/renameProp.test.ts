import { describe, it, expect } from "vitest";

import { renameProp } from "../renameProp";

describe("renameProp", () => {
  it("должен переименовывать свойство и сохранять остальные", () => {
    const input = { a: 1, b: 2 };

    const result = renameProp(input, "a", "id");

    expect(result).toEqual({ b: 2, id: 1 });
    expect((result as any).a).toBeUndefined();
  });

  it("не должен мутировать исходный объект", () => {
    const input = { a: 1, b: 2 };

    const result = renameProp(input, "a", "id");

    expect(input).toEqual({ a: 1, b: 2 });
    expect(result).not.toBe(input);
  });

  it("если старого свойства нет, должен добавить новое со значением undefined", () => {
    const input = { b: 2 };

    const result = renameProp(input as any, "a", "id");

    expect(result).toHaveProperty("id");
    expect(result.id).toBeUndefined();
    expect(result).toEqual({ b: 2, id: undefined });
  });

  it("должен корректно переносить ссылочные значения (shallow copy)", () => {
    const obj = { nested: { value: 5 } };
    const input = { a: obj };

    const result = renameProp(input, "a", "alias");

    expect(result.alias).toBe(obj);
    // изменение во вложенном объекте отражается в результирующем значении (shallow)
    result.alias.nested.value = 10;
    expect(obj.nested.value).toBe(10);
  });
});
