import assert from "node:assert/strict";
import test from "node:test";
import { createCandidateMatcher } from "../src/modern/candidates";
import matchCommon from "../src/modern/common-search";

const ranges = [[0x4e00, "Y"]] as const;

test("an empty alternative list keeps the primary initial", () => {
  const match = createCandidateMatcher(ranges, { "一": "" });
  assert.equal(match("一", "Y"), true);
  assert.equal(match("一", "y"), true);
  assert.equal(match("一", "一"), false);
  assert.equal(match("一", "Z"), false);
});

test("an explicit alternative list replaces the primary initial", () => {
  const match = createCandidateMatcher(ranges, { "一": "Z" });
  assert.equal(match("一", "Z"), true);
  assert.equal(match("一", "Y"), false);
  assert.equal(match("一", "一"), false);
});

test("non-string alternative lists fail when the matcher is created", () => {
  assert.throws(() => createCandidateMatcher(ranges, { "一": 1 as unknown as string }),
    (error: unknown) => error instanceof TypeError && /Alternative initials/.test((error as Error).message));
});

test("a non-string query is a TypeError, not a property-read failure", () => {
  for (const query of [undefined, null, 12, ["cq"]]) {
    assert.throws(() => matchCommon("重庆", query as string),
      (error: unknown) => error instanceof TypeError && (error as Error).message === "Search query must be a string");
  }
  assert.equal(matchCommon("重庆", ""), false);
  assert.equal(matchCommon("重庆", "cq"), true);
});
