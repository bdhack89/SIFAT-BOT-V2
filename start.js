const { getHealth } = require("./health");

let started = false;

function startGuardian() {
  if (started) return;

  started = true;

  console.log("🛡️ SIFAT BOT Guardian Started");

  const health = getHealth();

  console.log("Status:", health.status);
  console.log("Uptime:", health.uptime, "seconds");

  process.on("SIGTERM", () => {
    console.log("SIFAT BOT is shutting down...");
  });

  process.on("SIGINT", () => {
    console.log("SIFAT BOT stopped.");
    process.exit(0);
  });
}

module.exports = { startGuardian };
