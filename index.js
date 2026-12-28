const http = require("node:http");

const port = process.env.PORT || 3000;
const googleTagId = process.env.GOOGLE_TAG_ID;

if (googleTagId && !/^G-[A-Z0-9]+$/.test(googleTagId)) {
  throw new Error("GOOGLE_TAG_ID must be a Google Analytics measurement ID (G-XXXXXXXXXX)");
}

const analyticsTag = googleTagId
  ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${googleTagId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${googleTagId}');</script>`
  : "";

http.createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Hello</title>${analyticsTag}</head><body><h1>Hello, world!</h1></body></html>`);
}).listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
