// Servidor local sencillo: node servidor.js  ->  http://localhost:5178
const http = require("http"), fs = require("fs"), path = require("path");
const tipos = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".webp": "image/webp", ".png": "image/png" };
const permitido = /^\/(index\.html|styles\.css|config\.js|app\.js|img\/[a-z0-9-]+\.(webp|png))$/;
http.createServer((req, res) => {
  let ruta = req.url.split("?")[0];
  if (ruta === "/") ruta = "/index.html";
  const archivo = path.join(__dirname, ruta);
  if (!permitido.test(ruta) || !fs.existsSync(archivo)) { res.writeHead(404).end("No encontrado"); return; }
  res.writeHead(200, { "Content-Type": tipos[path.extname(ruta)], "Cache-Control": "no-store" });
  fs.createReadStream(archivo).pipe(res);
}).listen(+process.env.PUERTO || 5178, process.env.RED || "127.0.0.1", function () { console.log("http://" + this.address().address + ":" + this.address().port); });
