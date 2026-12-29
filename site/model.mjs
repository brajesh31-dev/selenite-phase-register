export const R = 90;
export const C = 120;
export const DEFAULT = 45;

export function phaseName(angle) {
  if (angle === 0 || angle === 360) return "New Moon";
  if (angle < 90) return "Waxing crescent";
  if (angle === 90) return "First quarter";
  if (angle < 180) return "Waxing gibbous";
  if (angle === 180) return "Full Moon";
  if (angle < 270) return "Waning gibbous";
  if (angle === 270) return "Last quarter";
  return "Waning crescent";
}

export function phase(angle) {
  if (!Number.isInteger(angle) || angle < 0 || angle > 360) {
    throw new RangeError("Angle must be an integer from 0 to 360");
  }
  const t = angle * Math.PI / 180;
  const cos = angle === 90 || angle === 270 ? 0 : Math.cos(t);
  const fraction = (1 - cos) / 2;
  const waxing = angle <= 180;
  const sign = waxing ? 1 : -1;
  const k = sign * cos;
  let path = "";
  if (angle === 180) {
    path = "M 120 30 A 90 90 0 0 1 120 210 A 90 90 0 0 1 120 30 Z";
  } else if (angle !== 0 && angle !== 360) {
    const outer = waxing ? 1 : 0;
    const terminal = k < 0 ? 1 : 0;
    path = "M 120 30 A 90 90 0 0 " + outer + " 120 210 ";
    path += k === 0 ? "L 120 30 Z" :
      "A " + Math.abs(k * R) + " 90 0 0 " + terminal + " 120 30 Z";
  }
  return {
    angle, name: phaseName(angle), fraction, k, waxing, path,
    orbitX: 130 + 65 * cos, orbitY: 80 - 65 * Math.sin(t)
  };
}

export function inverse(percent) {
  if (!Number.isInteger(percent) || percent < 0 || percent > 100) {
    throw new RangeError("Percent must be an integer from 0 to 100");
  }
  const a = Math.acos(1 - 2 * percent / 100) * 180 / Math.PI;
  return [a, 360 - a];
}

export function register() {
  let applied = DEFAULT, draft = DEFAULT, history = [];
  return Object.freeze({
    get state() { return {applied, draft, history: history.length}; },
    set(value) { phase(value); draft = value; },
    apply() {
      if (applied === draft) return false;
      history.push(applied);
      if (history.length > 32) history.shift();
      applied = draft;
      return true;
    },
    undo() {
      if (!history.length) return false;
      applied = history.pop();
      draft = applied;
      return true;
    },
    reset() { applied = draft = DEFAULT; history = []; }
  });
}
