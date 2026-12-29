const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), http = require("node:http");
const {chromium} = require("playwright");
const root = path.resolve(__dirname, "../site"), prefix = "/selenite-phase-register/";
const known = new Set(fs.readdirSync(root, {recursive: true})
  .filter(f => fs.statSync(path.join(root, f)).isFile()));
const mime = {".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server = http.createServer((req, res) => {
  const u = new URL(req.url, "http://localhost");
  let file = u.pathname === prefix ? "index.html" :
    u.pathname.startsWith(prefix) ? u.pathname.slice(prefix.length) : "";
  const ok = known.has(file);
  if (!ok) file = "404.html";
  res.writeHead(ok ? 200 : 404, {"Content-Type": mime[path.extname(file)] || "text/plain"});
  res.end(fs.readFileSync(path.join(root, file)));
});

async function journey(browser, url, width, motion) {
  const c = await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390, reducedMotion:motion});
  const p = await c.newPage(), errors = [];
  p.on("pageerror", e => errors.push(e.message));
  assert.equal((await p.goto(url)).status(), 200);
  const read = id => p.locator("#"+id).textContent();
  const attr = (id,k) => p.locator("#"+id).getAttribute(k);
  const pathD = () => attr("bright","d");
  const inside = (x,y) => p.locator("#bright").evaluate((el,xy)=>
    el.isPointInFill(new DOMPoint(...xy)), [x,y]);
  const click = async selector => {
    if(width<=390) await p.locator(selector).tap();
    else await p.locator(selector).click();
  };
  await p.waitForFunction(() => document.getElementById("bright").hasAttribute("d"));
  const opening = await pathD();
  assert.equal(await read("fraction"), "14.645%");
  assert.equal(await read("phase"), "Waxing crescent");
  assert.equal(await inside(200,120),true);
  assert.equal(await inside(170,120),false);
  await p.locator("#angle").focus();
  await p.keyboard.press("End");
  assert.equal(await read("draft"),"360°");
  assert.equal(await pathD(),opening);
  await click("#apply");
  assert.equal(await read("fraction"),"0.000%");
  assert.equal(await read("phase"),"New Moon");
  assert.equal(await attr("bright","visibility"),"hidden");
  await click('[data-angle="90"]');
  assert.equal(await attr("bright","visibility"),"hidden");
  await click("#apply");
  assert.equal(await read("fraction"),"50.000%");
  assert.equal(await read("phase"),"First quarter");
  const first = await pathD();
  assert.equal(first,"M 120 30 A 90 90 0 0 1 120 210 L 120 30 Z");
  assert.equal(await inside(160,120),true);
  assert.equal(await inside(80,120),false);
  assert.equal(await attr("orbit-dot","cy"),"15");
  await click('[data-angle="270"]');
  assert.equal(await pathD(),first);
  await click("#apply");
  assert.equal(await read("phase"),"Last quarter");
  assert.equal(await pathD(),"M 120 30 A 90 90 0 0 0 120 210 L 120 30 Z");
  assert.equal(await inside(80,120),true);
  assert.equal(await inside(160,120),false);
  assert.equal(await attr("orbit-dot","cy"),"145");
  await p.locator("#mirror").check();
  assert.equal(await attr("disk-orientation","transform"),"translate(240 0) scale(-1 1)");
  assert.equal(await read("fraction"),"50.000%");
  await click('[data-angle="180"]');
  await click("#apply");
  assert.equal(await read("fraction"),"100.000%");
  assert.equal(await inside(80,120),true);
  assert.equal(await inside(160,120),true);
  assert.equal(await read("history"),"4");
  await click("#apply");
  assert.equal(await read("history"),"4");
  await p.locator("#percent").fill("25");
  assert.equal(await read("wax"),"60.000°");
  assert.equal(await read("wane"),"300.000°");
  assert.equal(await read("fraction"),"100.000%");
  await click("#undo");
  assert.equal(await read("phase"),"Last quarter");
  assert.equal(await p.locator("#angle").inputValue(),"270");
  assert.equal(await read("target"),"25%");
  await click("#reset");
  assert.equal(await pathD(),opening);
  assert.equal(await read("fraction"),"14.645%");
  assert.equal(await read("history"),"0");
  assert.equal(await p.locator("#angle").inputValue(),"45");
  assert.equal(await p.locator("#mirror").isChecked(),false);
  assert.equal(await read("target"),"50%");
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}

(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try {
    for(const width of [1280,768,390,320]) {
      for(const motion of ["reduce","no-preference"]) {
        await journey(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  } finally { await browser.close(); server.close(); }
})().catch(e=>{console.error(e); server.close(); process.exitCode=1;});
