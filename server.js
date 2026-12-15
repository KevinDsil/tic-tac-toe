const http = require("http");
const fs = require("fs");
const path = require("path");

// Only these files are served.
const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/style.css": ["style.css", "text/css"],
  "/dist/main.js": ["dist/main.js", "text/javascript"],
  "/dist/game.js": ["dist/game.js", "text/javascript"],
};
const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  const match = files[req.url.split("?")[0]];
  if (!match) return res.writeHead(404).end("Not found");
  fs.readFile(path.join(__dirname, match[0]), (err, data) => {
    if (err) return res.writeHead(500).end("Run npm run build first");
    res.writeHead(200, { "Content-Type": match[1] }).end(data);
  });
}).listen(port, () => console.log(`Running at http://localhost:${port}`));
