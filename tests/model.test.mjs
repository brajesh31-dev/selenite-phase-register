import test from "node:test";
import assert from "node:assert/strict";
import {phase, inverse, register} from "../site/model.mjs";

test("all angles: independent half-angle, path arc area and strip integral", () => {
  let checks = 0, points = 0;
  for (let t = 0; t <= 360; t++) {
    const p = phase(t);
    const q = Math.sin(t * Math.PI / 360) ** 2;
    assert.ok(Math.abs(p.fraction - q) < 1e-12);
    let calc = 0;
    if (t === 0 || t === 360) {
      assert.equal(p.path, "");
    } else if (t === 180) {
      assert.equal(p.path, "M 120 30 A 90 90 0 0 1 120 210 A 90 90 0 0 1 120 30 Z");
      calc = 1;
    } else {
      const pattern = /^M 120 30 A 90 90 0 0 ([01]) 120 210 (?:A ([0-9.e+-]+) 90 0 0 ([01]) 120 30 Z|L 120 30 Z)$/;
      const match = p.path.match(pattern);
      assert.ok(match);
      const outer = Number(match[1]);
      assert.equal(outer, t < 180 ? 1 : 0);
      calc = match[2] === undefined ? .5 :
        (1 + (outer === Number(match[3]) ? 1 : -1) * Number(match[2]) / 90) / 2;
    }
    assert.ok(Math.abs(calc - q) < 1e-12);
    checks++;
    let area = 0;
    for (let i = 0; i < 1000; i++) {
      const y = -1 + (i + .5) * 2 / 1000;
      const h = Math.sqrt(1 - y * y);
      const term = p.k * h;
      const bright = p.waxing ? h - term : term + h;
      assert.ok(bright >= -1e-12 && bright <= 2 * h + 1e-12);
      area += bright * 2 / 1000;
      points++;
    }
    assert.ok(Math.abs(area / Math.PI - q) < .0001);
  }
  assert.equal(checks, 361);
  assert.equal(points, 361000);
});

test("phase names and inverse branches", () => {
  const names = ["New Moon", "Waxing crescent", "First quarter", "Waxing gibbous",
    "Full Moon", "Waning gibbous", "Last quarter", "Waning crescent"];
  for (let i = 0; i < 8; i++) assert.equal(phase(i * 45).name, names[i]);
  assert.equal(phase(360).name, names[0]);
  for (let i = 0; i <= 100; i++) {
    const [a, b] = inverse(i);
    assert.ok(Math.abs(Math.sin(a * Math.PI / 360) ** 2 - i / 100) < 1e-12);
    assert.ok(Math.abs(Math.sin(b * Math.PI / 360) ** 2 - i / 100) < 1e-12);
    assert.ok(Math.abs(a + b - 360) < 1e-12);
  }
  assert.throws(() => phase(-1));
  assert.throws(() => phase(1.5));
  assert.throws(() => inverse(101));
});

test("draft isolation, no-op, undo and bounded history", () => {
  const s = register();
  s.set(180);
  assert.equal(s.state.applied, 45);
  assert.ok(s.apply());
  assert.equal(s.state.applied, 180);
  assert.equal(s.apply(), false);
  assert.ok(s.undo());
  assert.equal(s.state.applied, 45);
  for (let i = 0; i < 40; i++) { s.set(i); s.apply(); }
  assert.equal(s.state.history, 32);
  s.reset();
  assert.deepEqual(s.state, {applied: 45, draft: 45, history: 0});
});
