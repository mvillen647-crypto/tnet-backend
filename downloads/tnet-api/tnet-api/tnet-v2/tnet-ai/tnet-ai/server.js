const crypto = require("crypto");

// simple in-memory keys (later we use DB)
const validKeys = [
  "tnet_live_123456",
  "tnet_dev_987654"
];

function generateKey() {
  return "tnet_" + crypto.randomBytes(16).toString("hex");
}

function checkKey(key) {
  return validKeys.includes(key);
}

module.exports = {
  generateKey,
  checkKey
};

