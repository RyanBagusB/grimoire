const https = require("https");
const fs = require("fs");
const path = require("path");
const os = require("os");
const next = require("next");
const bonjour = require("bonjour")();

const dev = process.argv.includes("--dev");
const app = next({ dev });
const handle = app.getRequestHandler();

const httpsOptions = {
  key: fs.readFileSync(
    path.join(__dirname, "../certs/server/server.key")
  ),
  cert: fs.readFileSync(
    path.join(__dirname, "../certs/server/server.crt")
  ),
};

const PORT = 3000;
const HOST = "0.0.0.0";

function getLocalIP() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "127.0.0.1";
}

app
  .prepare()
  .then(() => {
    const startTime = Date.now();
    const localIP = getLocalIP();

    console.log("Starting Grimoire...\n");
    console.log(`- Mode:\t\t${dev ? "development" : "production"}`);

    const server = https.createServer(httpsOptions, (req, res) => {
      handle(req, res);
    });

    server.listen(PORT, HOST, () => {
      console.log(`- Local:\thttps://localhost:${PORT}`);
      console.log(`- Network:\thttps://${localIP}:${PORT}`);
      console.log(`- mDNS:\t\thttps://grimoire.local:${PORT}\n`);

      bonjour.publish({
        name: "Grimoire",
        type: "https",
        port: PORT,
        host: "grimoire.local",
        txt: { version: "0.1.0" },
      });

      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`Ready in ${elapsed}s`);
    });
  })
  .catch((err) => {
    console.error("Failed to start Grimoire");
    console.error(err);
  });

