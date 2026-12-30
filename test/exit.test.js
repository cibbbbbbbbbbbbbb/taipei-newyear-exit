import { test } from "node:test";
import assert from "node:assert/strict";
import { FACTS, OPTIONS, isFreeWindow, recommend, summaryText } from "../src/exit.js";

test("facts match official announcement", () => {
  assert.equal(FACTS.continuousHours, 42);
  assert.deepEqual(FACTS.freeStations, ["南京三民", "臺北小巨蛋"]);
  assert.equal(FACTS.exitClosures.length, 5);
});
test("free window boundaries", () => {
  assert.equal(isFreeWindow("00:00"), true);
  assert.equal(isFreeWindow("05:59"), true);
  assert.equal(isFreeWindow("06:00"), false);
  assert.equal(isFreeWindow("23:30"), false);
});
test("invalid time rejected", () => {
  assert.throws(() => isFreeWindow("25:00"), RangeError);
  assert.throws(() => isFreeWindow("abc"), RangeError);
});
test("eastbound after midnight, willing to walk: free green station wins", () => {
  const r = recommend({ direction: "east", time: "00:30", rain: false, walkToleranceMin: 25 });
  assert.equal(r.best.freeEntry, true);
  assert.equal(r.best.fareFree, true);
});
test("rain and low walk tolerance: nearby blue station wins", () => {
  const r = recommend({ direction: "west", time: "00:30", rain: true, walkToleranceMin: 10 });
  assert.equal(r.best.freeEntry, false);
  assert.ok(r.best.walkEstimateMin <= 10);
});
test("before midnight no free fare anywhere", () => {
  const r = recommend({ direction: "east", time: "23:30", walkToleranceMin: 25 });
  assert.equal(r.freeWindow, false);
  assert.equal(r.best.fareFree, false);
  assert.ok(r.alternatives.every((a) => a.fareFree === false));
});
test("northbound favors green line transfer options", () => {
  const r = recommend({ direction: "north", time: "01:00", walkToleranceMin: 25 });
  assert.equal(r.best.freeEntry, true);
});
test("invalid direction rejected", () => {
  assert.throws(() => recommend({ direction: "up" }), RangeError);
});
test("negative walk tolerance rejected", () => {
  assert.throws(() => recommend({ walkToleranceMin: -1 }), RangeError);
});
test("all four options ranked, none dropped", () => {
  const r = recommend({});
  assert.equal(1 + r.alternatives.length, OPTIONS.length);
});
test("warnings state estimates and no live data", () => {
  const r = recommend({});
  assert.ok(r.warnings.some((w) => w.includes("估計")));
  assert.ok(r.warnings.some((w) => w.includes("沒有即時人潮")));
  assert.ok(r.warnings.some((w) => w.includes("21:30")));
});
test("summary mentions station and fare", () => {
  const s = summaryText(recommend({ direction: "east", time: "00:30", walkToleranceMin: 25 }));
  assert.ok(s.includes("南京三民") || s.includes("臺北小巨蛋"));
  assert.ok(s.includes("0元"));
});
