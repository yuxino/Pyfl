import assert from "node:assert/strict";
import test from "node:test";
import common from "../src/modern/data/common.json";
import commonAlternatives from "../src/modern/data/common-alternatives.json";
import commonRanges from "../src/modern/data/common-ranges.json";
import full from "../src/modern/data/full.json";
import fullAlternatives from "../src/modern/data/full-alternatives.json";
import fullRanges from "../src/modern/data/full-ranges.json";
import phrases from "../src/modern/data/phrases.json";
import { createLookup, type Range } from "../src/modern/runtime";

test("runtime range and alternative files match the canonical inventories", () => {
  assert.deepEqual(commonRanges, common.ranges);
  assert.deepEqual(commonAlternatives, common.alternatives);
  assert.deepEqual(fullRanges, full.ranges);
  assert.deepEqual(fullAlternatives, full.alternatives);
});

test("every curated phrase initial is a real candidate in both inventories", () => {
  assert.equal(phrases.length, 36);
  assert.equal(new Set(phrases.map(rule => rule.word)).size, phrases.length);
  for (const [name, ranges, alternatives] of [
    ["common", commonRanges, commonAlternatives],
    ["full", fullRanges, fullAlternatives],
  ] as const) {
    const lookup = createLookup(ranges as Range[]);
    for (const { word, initials } of phrases) {
      const chars = Array.from(word);
      assert.equal(chars.length, initials.length, word);
      chars.forEach((char, index) => {
        const primary = lookup(char.codePointAt(0)!);
        const choices = alternatives[char as keyof typeof alternatives] ?? primary;
        assert.ok(primary, `${name} has no reading for ${char} in ${word}`);
        assert.ok(choices.includes(initials[index]),
          `${name} ${word}: ${char} initial ${initials[index]} is not in ${choices}`);
      });
    }
  }
});
