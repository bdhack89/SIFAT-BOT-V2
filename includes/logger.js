
const COLORS = {
  reset: "\x1b[0m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m"
};

function log(type, message) {
  const color = COLORS[type] || COLORS.cyan;
  const time = new Date().toLocaleString();

  console.log(
    `${color}[${type.toUpperCase()}]${COLORS.reset} ${time} - ${message}`
  );
}

module.exports = {
  info: (msg) => log("cyan", msg),
  success: (msg) => log("green", msg),
  error: (msg) => log("red", msg),
  warn: (msg) => log("yellow", msg)
};
