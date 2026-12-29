import {DEFAULT, phase, inverse, register} from "./model.mjs";

const $ = id => document.getElementById(id);
const state = register();
const number = n => n.toFixed(3);

function showDraft() {
  $("angle").value = String(state.state.draft);
  $("draft").textContent = state.state.draft + "°";
}

function mirror() {
  const value = $("mirror").checked ? "translate(240 0) scale(-1 1)" : "";
  $("disk-orientation").setAttribute("transform", value);
}

function show(message) {
  const p = phase(state.state.applied);
  $("bright").setAttribute("d", p.path);
  $("bright").setAttribute("visibility", p.path ? "visible" : "hidden");
  $("orbit-dot").setAttribute("cx", String(p.orbitX));
  $("orbit-dot").setAttribute("cy", String(p.orbitY));
  $("phase").textContent = p.name;
  $("applied").textContent = p.angle + "°";
  $("fraction").textContent = number(100 * p.fraction) + "%";
  $("history").textContent = String(state.state.history);
  $("undo").disabled = state.state.history === 0;
  $("disk-desc").textContent = p.name + ", " +
    number(100 * p.fraction) + "% of the projected disk illuminated.";
  $("status").textContent = message;
  showDraft();
  mirror();
}

function updateInverse() {
  const p = Number($("percent").value);
  const [a, b] = inverse(p);
  $("target").textContent = p + "%";
  $("wax").textContent = number(a) + "°";
  $("wane").textContent = number(b) + "°";
}

$("angle").addEventListener("input", () => {
  state.set(Number($("angle").value));
  showDraft();
  $("status").textContent = "Draft changed; apply to update.";
});

for (const b of document.querySelectorAll("[data-angle]")) {
  b.addEventListener("click", () => {
    state.set(Number(b.dataset.angle));
    showDraft();
    $("status").textContent = "Preset draft selected.";
  });
}

$("apply").addEventListener("click", () => {
  show(state.apply() ? "Angle applied." : "No change.");
});
$("undo").addEventListener("click", () => {
  state.undo();
  show("Previous angle restored.");
});
$("reset").addEventListener("click", () => {
  state.reset();
  $("mirror").checked = false;
  $("percent").value = "50";
  updateInverse();
  show("Opening phase restored.");
});
$("mirror").addEventListener("change", mirror);
$("percent").addEventListener("input", updateInverse);
$("angle").value = String(DEFAULT);
updateInverse();
show("Opening phase.");
