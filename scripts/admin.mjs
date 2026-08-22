// Localhost-only content editor. Never bundled, never deployed.
// Run with: npm run admin
//
// It rewrites src/content/products.js and writes images into
// public/images/products/. It does not touch git — committing stays yours.

import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(ROOT, "src/content/products.js");
const IMG_DIR = path.join(ROOT, "public/images/products");
const PORT = 4000;

async function readProducts() {
  const mod = await import(pathToFileURL(DATA).href + `?t=${Date.now()}`);
  return mod.products;
}

async function writeProducts(products) {
  const body = `export const products = ${JSON.stringify(products, null, 2)};

export const categories = [
  { id: "hammasi", label: "Hammasi" },
  { id: "muzqaymoq", label: "Muzqaymoq" },
  { id: "sorbet", label: "Sorbet" },
];
`;
  await fs.writeFile(DATA, body, "utf8");
}

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9\u0400-\u04ff]+/gi, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}

const PAGE = `<!doctype html><html lang="uz"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dolce Freddo — admin</title>
<style>
:root{--ink:#1b1b64;--paper:#f8f7f4;--line:#e2e0da}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 system-ui,sans-serif}
header{display:flex;justify-content:space-between;align-items:center;padding:18px 24px;border-bottom:1px solid var(--line)}
h1{font-size:17px;margin:0;letter-spacing:.1em;text-transform:uppercase}
main{display:grid;grid-template-columns:1fr 380px;gap:0;min-height:calc(100vh - 61px)}
#list{padding:24px;overflow:auto}
#side{border-left:1px solid var(--line);padding:24px;background:#fff;overflow:auto}
.row{display:flex;gap:12px;align-items:center;border:1px solid var(--line);border-radius:4px;padding:10px;margin-bottom:8px;background:#fff}
.row img{width:48px;height:48px;object-fit:contain;background:#f2f2ef;border-radius:3px}
.row .m{flex:1;min-width:0}
.row b{display:block;font-size:14px}
.row span{display:block;font-size:12px;opacity:.55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
button{font:inherit;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:3px;cursor:pointer;padding:6px 10px}
button:hover{background:var(--ink);color:#fff;border-color:var(--ink)}
button.primary{background:var(--ink);color:#fff;border-color:var(--ink);padding:11px 18px;width:100%}
button.primary:hover{opacity:.85}
button:disabled{opacity:.35;cursor:not-allowed}
label{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;opacity:.6;margin:14px 0 6px}
input,textarea,select{width:100%;padding:10px 11px;font:inherit;border:1.5px solid var(--line);border-radius:3px;background:#fff;color:var(--ink)}
input:focus,textarea:focus,select:focus{outline:none;border-color:var(--ink)}
textarea{min-height:90px;resize:vertical}
.drop{border:1.5px dashed var(--line);border-radius:4px;padding:18px;text-align:center;cursor:pointer;font-size:13px;opacity:.75}
.drop:hover,.drop.hot{border-color:var(--ink);opacity:1}
.sw{display:flex;gap:8px;flex-wrap:wrap}
.sw button{width:32px;height:32px;border-radius:50%;padding:0;border:2px solid transparent}
.sw button[aria-pressed=true]{border-color:var(--ink)}
.sw button:hover{opacity:.8}
.note{font-size:12.5px;background:#eef3fa;border:1px solid #d7e4f3;border-radius:4px;padding:11px;line-height:1.5}
.toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,70px);background:var(--ink);color:#fff;padding:11px 18px;border-radius:3px;font-size:13px;opacity:0;transition:.35s}
.toast.on{transform:translate(-50%,0);opacity:1}
</style>
<header><h1>Dolce Freddo — mahsulotlar</h1><span id="count" style="opacity:.5;font-size:13px"></span></header>
<main>
  <div id="list"></div>
  <div id="side">
    <div class="note">Saqlaganingizdan keyin <b>git add . && git commit</b> qilishni unutmang. Panel git'ga tegmaydi.</div>
    <label for="name">Nomi</label><input id="name" maxlength="30" placeholder="Pista">
    <label for="short">Qisqa izoh</label><input id="short" maxlength="60" placeholder="Yong'oqli, quyuq">
    <label for="desc">Tavsif</label><textarea id="desc" maxlength="300"></textarea>
    <label for="cat">Turkum</label>
    <select id="cat"><option value="muzqaymoq">Muzqaymoq</option><option value="sorbet">Sorbet</option></select>
    <label>Fon rangi</label><div class="sw" id="sw"></div>
    <label>Rasm</label>
    <div class="drop" id="drop">Rasmni tashlang yoki bosing</div>
    <input type="file" id="file" accept="image/*" hidden>
    <div id="prev" style="display:none;margin-top:10px"><img id="prevImg" style="width:70px;height:70px;object-fit:contain;background:#f2f2ef;border-radius:3px"></div>
    <div style="margin-top:20px;display:flex;gap:8px">
      <button class="primary" id="save">Saqlash</button>
      <button id="cancel" style="display:none">Bekor</button>
    </div>
  </div>
</main>
<div class="toast" id="toast"></div>
<script>
const PAL=['#ffe1a8','#bfe4fb','#f9c9d4','#cfead0','#ded0f2','#ffd7c2','#e8d3c4','#dcecc0'];
let items=[],editing=null,img=null,accent=PAL[0];
const $=id=>document.getElementById(id);
const sw=$('sw');
sw.innerHTML=PAL.map(c=>'<button style="background:'+c+'" data-c="'+c+'" aria-pressed="false" aria-label="'+c+'"></button>').join('');
sw.onclick=e=>{const b=e.target.closest('button');if(!b)return;accent=b.dataset.c;mark()};
function mark(){[...sw.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===accent))}
mark();

$('drop').onclick=()=>$('file').click();
$('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('hot')};
$('drop').ondragleave=()=>$('drop').classList.remove('hot');
$('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('hot');pick(e.dataTransfer.files[0])};
$('file').onchange=e=>pick(e.target.files[0]);

async function pick(f){
  if(!f||!f.type.startsWith('image/'))return toast('Faqat rasm fayli');
  const im=new Image();im.src=URL.createObjectURL(f);await im.decode();
  const s=Math.min(1,900/Math.max(im.width,im.height));
  const c=document.createElement('canvas');
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  img=c.toDataURL('image/webp',.88);
  URL.revokeObjectURL(im.src);
  $('prevImg').src=img;$('prev').style.display='block';
}

async function load(){
  items=await (await fetch('/api/products')).json();
  render();
}
function render(){
  $('count').textContent=items.length+' ta ta\\'m';
  $('list').innerHTML=items.map((p,i)=>
    '<div class="row"><img src="'+p.image+'?v='+Date.now()+'" alt="">'+
    '<div class="m"><b>'+esc(p.name)+'</b><span>'+esc(p.short||'')+'</span></div>'+
    '<button data-up="'+i+'" '+(i?'':'disabled')+'>&uarr;</button>'+
    '<button data-down="'+i+'" '+(i<items.length-1?'':'disabled')+'>&darr;</button>'+
    '<button data-edit="'+i+'">Tahrir</button>'+
    '<button data-del="'+i+'">O\\'chirish</button></div>').join('');
}
function esc(s){return String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}

$('list').onclick=async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.up!==undefined){const i=+b.dataset.up;[items[i-1],items[i]]=[items[i],items[i-1]];return commit()}
  if(b.dataset.down!==undefined){const i=+b.dataset.down;[items[i+1],items[i]]=[items[i],items[i+1]];return commit()}
  if(b.dataset.del!==undefined){const i=+b.dataset.del;
    if(confirm('"'+items[i].name+'" o\\'chirilsinmi?')){items.splice(i,1);return commit()}}
  if(b.dataset.edit!==undefined){
    const i=+b.dataset.edit,p=items[i];editing=i;
    $('name').value=p.name;$('short').value=p.short||'';$('desc').value=p.description||'';
    $('cat').value=p.category;accent=p.accent;mark();img=null;
    $('prevImg').src=p.image;$('prev').style.display='block';
    $('cancel').style.display='block';$('name').focus();
  }
};
$('cancel').onclick=()=>reset();
function reset(){editing=null;img=null;$('name').value='';$('short').value='';$('desc').value='';
  $('prev').style.display='none';$('cancel').style.display='none'}

$('save').onclick=async()=>{
  const name=$('name').value.trim();
  if(!name)return toast('Nomini kiriting');
  if(editing===null&&!img)return toast('Rasm tanlang');
  const body={name,short:$('short').value.trim(),description:$('desc').value.trim(),
    category:$('cat').value,accent,image:img,index:editing};
  const r=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!r.ok)return toast('Saqlashda xatolik');
  items=await r.json();render();reset();toast('Saqlandi — endi commit qiling');
};

async function commit(){
  const r=await fetch('/api/reorder',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(items)});
  items=await r.json();render();toast('Yangilandi');
}

let t;function toast(m){$('toast').textContent=m;$('toast').classList.add('on');
  clearTimeout(t);t=setTimeout(()=>$('toast').classList.remove('on'),2400)}
load();
</script></html>`;

function json(res, data, code = 200) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function body(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (c) => {
      raw += c;
      if (raw.length > 20e6) reject(new Error("too large"));
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        reject(e);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");

    if (url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(PAGE);
    }

    if (url.pathname === "/api/products") {
      return json(res, await readProducts());
    }

    if (url.pathname === "/api/reorder" && req.method === "POST") {
      const next = await body(req);
      await writeProducts(next);
      return json(res, next);
    }

    if (url.pathname === "/api/save" && req.method === "POST") {
      const b = await body(req);
      const products = await readProducts();
      const slug = slugify(b.name) || `tam-${Date.now()}`;

      let imagePath;
      if (b.image) {
        const base64 = b.image.split(",")[1];
        await fs.mkdir(IMG_DIR, { recursive: true });
        await fs.writeFile(path.join(IMG_DIR, `${slug}.webp`), Buffer.from(base64, "base64"));
        imagePath = `/images/products/${slug}.webp`;
      }

      const record = {
        id: slug,
        slug,
        name: b.name,
        category: b.category,
        accent: b.accent,
        image: imagePath,
        short: b.short,
        description: b.description,
      };

      if (b.index === null || b.index === undefined) {
        products.push(record);
      } else {
        const old = products[b.index];
        // Keep the previous image if none was uploaded during this edit.
        record.image = imagePath || old.image;
        // Renaming leaves the old file behind on purpose: deleting it would
        // break any build already referencing it. Clean up by hand if needed.
        products[b.index] = record;
      }

      await writeProducts(products);
      return json(res, products);
    }

    // Serve product images so the panel can preview them.
    if (url.pathname.startsWith("/images/")) {
      const file = path.join(ROOT, "public", url.pathname);
      if (!file.startsWith(path.join(ROOT, "public"))) {
        res.writeHead(403);
        return res.end();
      }
      const data = await fs.readFile(file);
      res.writeHead(200, { "Content-Type": "image/webp" });
      return res.end(data);
    }

    res.writeHead(404);
    res.end("Topilmadi");
  } catch (err) {
    console.error(err);
    json(res, { error: String(err) }, 500);
  }
});

// Bound to loopback only — never reachable from the network.
server.listen(PORT, "127.0.0.1", () => {
  console.log(`\n  Admin panel:  http://localhost:${PORT}\n  To'xtatish:   Ctrl+C\n`);
});
