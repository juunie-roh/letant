import type Parser from "tree-sitter";

import { LetantError } from "@/common/error";
import type { Plugin } from "@/core";

/**
 *  Validates whether the target is tree-sitter language module.
 */
export function isTreeSitterLanguage(
  target: unknown,
): target is Parser.Language {
  return (
    typeof target === "object" &&
    target !== null &&
    "nodeTypeInfo" in target &&
    target.nodeTypeInfo !== null &&
    Array.isArray(target.nodeTypeInfo)
  );
}

/**
 * Validates whether the target is a record of tree-sitter language module.
 */
export function isTreeSitterLanguageRecord(
  target: unknown,
): target is Record<string, Parser.Language> {
  return (
    typeof target === "object" &&
    target !== null &&
    Object.values(target).length > 0 &&
    Object.values(target).every(isTreeSitterLanguage)
  );
}

/**
 * Coerces the target to be true.
 */
export function assertDefined(
  target: boolean,
  error?: LetantError,
): asserts target;
/**
 * Coerces the target to be defined.
 */
export function assertDefined<T>(
  target: T | null | undefined,
  error?: LetantError,
): asserts target is T;

export function assertDefined(target: any, error?: LetantError) {
  if (target === false || target === null || typeof target === "undefined") {
    throw error ?? new Error("Unspecified undefined error");
  }
}

/**
 * Coerces the target to satisfy {@link Parser.Language}.
 */
export function assertTreeSitterLanguage(
  target: unknown,
  name: string,
  error: Error,
): asserts target is Parser.Language {
  if (!isTreeSitterLanguage(target)) {
    if (isTreeSitterLanguageRecord(target)) {
      // if a module exports the record of languages, output help message
      error.message = `${name} requires a language spec: ${Object.keys(target).join(" or ")}`;
      throw error;
    }

    // throws on invalid module
    error.message = `Invalid tree-sitter language: ${name}`;
    throw error;
  }
}

/**
 * Coerces the target to satisfy {@link Plugin.Descriptor}.
 */
export function assertPluginDescriptor(
  target: unknown,
  name: string,
  error: Error,
): asserts target is Plugin.Descriptor {
  const fail = (reason: string) => {
    error.message = `Failed to load plugin "${name}", ${reason}`;
    throw error;
  };

  if (typeof target !== "object" || target === null)
    fail("target is not an object");

  const mod = target as Record<string, unknown>;

  if (!isTreeSitterLanguage(mod.language))
    fail("missing or invalid tree-sitter language");

  if (!Array.isArray(mod.extensions) || mod.extensions.length === 0)
    fail("missing or invalid 'extensions'");

  if (typeof mod.extract !== "function") fail("missing or invalid 'extract'");
}
