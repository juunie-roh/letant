import { describe, expect, it } from "vitest";

import { LetantError } from "@/common/error";

import { assertDefined } from "./checker";

describe("assertDefined — boolean overload", () => {
  it("does not throw for true", () => {
    expect(() => assertDefined(true)).not.toThrow();
  });

  it("throws for false", () => {
    expect(() => assertDefined(false)).toThrow();
  });

  it("throws the provided SpineError for false", () => {
    const error = new LetantError("CORE_NO_CONFIG", "test");
    expect(() => assertDefined(false, error)).toThrow(error);
  });

  it("throws a plain Error when no error provided for false", () => {
    expect(() => assertDefined(false)).toThrow(Error);
  });
});

describe("assertDefined — generic overload", () => {
  it("does not throw for a defined value", () => {
    expect(() => assertDefined("hello")).not.toThrow();
    expect(() => assertDefined(0)).not.toThrow();
    expect(() => assertDefined("")).not.toThrow();
    expect(() => assertDefined([])).not.toThrow();
    expect(() => assertDefined({})).not.toThrow();
  });

  it("throws for null", () => {
    expect(() => assertDefined(null)).toThrow();
  });

  it("throws for undefined", () => {
    expect(() => assertDefined(undefined)).toThrow();
  });

  it("throws the provided SpineError for null", () => {
    const error = new LetantError("TREE_NO_NODE", "missing node");
    expect(() => assertDefined(null, error)).toThrow(error);
  });

  it("throws the provided SpineError for undefined", () => {
    const error = new LetantError("TREE_NO_NODE", "missing node");
    expect(() => assertDefined(undefined, error)).toThrow(error);
  });

  it("throws a plain Error when no error provided for null", () => {
    expect(() => assertDefined(null)).toThrow(Error);
  });

  it("throws a plain Error when no error provided for undefined", () => {
    expect(() => assertDefined(undefined)).toThrow(Error);
  });
});
