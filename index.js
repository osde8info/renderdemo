const http = require("node:http");

const port = process.env.PORT || 3000;

http.createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end("<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Hello</title></head><body><h1>Hello, world!</h1></body></html>");
}).listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
