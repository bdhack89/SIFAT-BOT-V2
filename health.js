const os = require("os");

function getHealth() {
  const memory = process.memoryUsage();

  return {
    name: "SIFAT BOT",
    status: "ONLINE",
    uptime: Math.floor(process.uptime()),
    memory: Math.round(memory.heapUsed / 1024 / 1024),
    platform: os.platform(),
    node: process.version,
    time: new Date().toISOString()
  };
}

module.exports = { getHealth };
