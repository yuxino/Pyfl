import assert from "node:assert/strict";
import test from "node:test";
import { createInitials } from "../src/modern/runtime";

test("invalid phrase rules name the offending word and initials", () => {
  const cases: Array<[unknown, RegExp]> = [
    [null, /the rule is missing/],
    [undefined, /the rule is missing/],
    [{ word: 123, initials: "A" }, /word is number, initials is "A"/],
    [{ word: "甲", initials: null }, /word is "甲", initials is null/],
    [{ word: "", initials: "" }, /word is "", initials is ""/],
    [{ word: "甲乙", initials: "A" }, /word is "甲乙", initials is "A"/],
    [{ word: "𠮷", initials: "AB" }, /word is "𠮷", initials is "AB"/],
    [{ word: "甲", initials: "a" }, /word is "甲", initials is "a"/],
  ];
  for (const [rule, message] of cases) {
    assert.throws(() => createInitials([], [rule as { word: string; initials: string }]),
      (error: unknown) => error instanceof TypeError && message.test((error as Error).message));
  }
});

test("a valid rule still converts after rejected rules are not installed", () => {
  const convert = createInitials([[0x4e00, "ABC"]], [{ word: "一丁", initials: "XY" }]);
  assert.equal(convert("一丁丂"), "XYC");
  assert.throws(() => createInitials([], [{ word: "一丁", initials: "XY" }, { word: "甲", initials: "a" }]), TypeError);
  assert.equal(convert("一丁"), "XY");
});
