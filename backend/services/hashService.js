
const crypto = require("crypto");

// Initial previous hash for the first event
const GENESIS_PREVIOUS_HASH = "0".repeat(64);

// Stable JSON serialization for consistent hashing
const stableStringify = (value) => {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }

  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }

  const sortedKeys = Object.keys(value).sort();

  return `{${sortedKeys
    .map(
      (key) =>
        `${JSON.stringify(key)}:${stableStringify(value[key])}`
    )
    .join(",")}}`;
};

// Generate SHA-256 hash for a custody event
const createEventHash = (event) => {
  const payload = {
    batch_id: event.batch_id,
    sequence_number: event.sequence_number,
    event_type: event.event_type,
    actor_id: event.actor_id,
    previous_custodian_id: event.previous_custodian_id,
    new_custodian_id: event.new_custodian_id,
    transfer_id: event.transfer_id,
    event_data: event.event_data,
    event_timestamp: event.event_timestamp,
    previous_hash: event.previous_hash,
  };

  return crypto
    .createHash("sha256")
    .update(stableStringify(payload))
    .digest("hex");
};

module.exports = {
  GENESIS_PREVIOUS_HASH,
  createEventHash,
};
