const os = require("os");

function getHealth() {
  const memory = process.memoryUsage();

  return {
    botName: "SIFAT BOT",
    status: "ONLINE",
    uptime: Math.floor(process.uptime()),
    memory: {
      used: Math.round(memory.heapUsed / 1024 / 1024),
      total: Math.round(memory.heapTotal / 1024 / 1024)
    },
    platform: os.platform(),
    nodeVersion: process.version,
    timestamp: new Date().toISOString()
  };
}

module.exports = { getHealth };
