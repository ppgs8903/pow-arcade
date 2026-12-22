/** Build a single self-contained HTML file (for phone testing / sharing).
 *  Uses esbuild IIFE output — no ES modules, no dynamic/data-URI imports,
 *  so it runs from file:// on mobile browsers. Output: ../pow-fruit.html */
import { build } from "esbuild";
import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("dist-single", { recursive: true });

const result = await build({
  entryPoints: ["src/game-entry.tsx"],
  bundle: true, minify: true, format: "iife", target: "es2017",
  jsx: "automatic", write: false, outdir: "dist-single",
  loader: { ".mp3": "dataurl" },
  define: {
    "process.env.NODE_ENV": '"production"',
    "import.meta.env.VITE_PLATFORM": '"web"',
    "import.meta.env.VITE_DEFAULT_LANG": '"en"',
    "import.meta.env.VITE_APP_NAME": '"pow-fruit"',
  },
});
const js = result.outputFiles.find((f) => f.path.endsWith(".js")).text
  .replaceAll("</script", "<\\/script");
const css = result.outputFiles.find((f) => f.path.endsWith(".css"))?.text ?? "";
const polyfill = `<script>
/* WeChat X5 / old WebView polyfills */
window.globalThis=window.globalThis||window;
if(!window.queueMicrotask)window.queueMicrotask=function(f){Promise.resolve().then(f);};
if(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){return this.split(a).join(b);};
if(!Object.fromEntries)Object.fromEntries=function(e){var o={};e.forEach(function(p){o[p[0]]=p[1];});return o;};
if(!Array.prototype.flat)Array.prototype.flat=function(){return this.reduce(function(a,c){return a.concat(c);},[]);};
if(!Promise.allSettled)Promise.allSettled=function(ps){return Promise.all(ps.map(function(p){return Promise.resolve(p).then(function(v){return{status:"fulfilled",value:v};},function(r){return{status:"rejected",reason:r};});}));};
window.addEventListener("error",function(e){var r=document.getElementById("root");if(r&&!r.firstChild)r.innerHTML='<div style="padding:24px;font-family:sans-serif;color:#191423">Load error: '+(e.message||"unknown")+"</div>";});
</scr` + `ipt>`;
writeFileSync("dist-single/pow-fruit.html", `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
<title>POW! FRUIT</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
${polyfill}
<script>${js}</script>
</body>
</html>`);
console.log("dist-single/pow-fruit.html written");
