
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/") {
    res.end(JSON.stringify({
      name: "STARMOON GTPS",
      status: "online",
      version: "1.0.0"
    }));
    return;
  }

  if (req.url === "/health") {
    res.end(JSON.stringify({
      status: "healthy"
    }));
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({
    error: "Not found"
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`STARMOON running on port ${PORT}`);
});
