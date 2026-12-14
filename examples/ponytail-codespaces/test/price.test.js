import test from "node:test";
import assert from "node:assert/strict";
import { finalPrice as overbuilt } from "../src/overbuilt.js";
import { finalPrice as ponytail } from "../src/ponytail.js";

test("두 버전의 결과가 같다", () => {
  for (const type of ["student", "senior", "guest", undefined]) {
    assert.equal(ponytail(10000, type), overbuilt(10000, type));
  }
});
