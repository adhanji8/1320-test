const http = require("node:http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.end("<h1>Welcome to our better site</h1>");
});
server.listen(8081, () => console.log("site running"));
