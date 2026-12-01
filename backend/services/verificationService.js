
const { createEventHash, GENESIS_PREVIOUS_HASH } = require("./hashService");

const verifyBatchIntegrity = (events, batch) => {
  if (!events || events.length === 0) {
    return {
      valid: false,
      message: "No custody events found",
    };
  }

  let expectedPreviousHash = GENESIS_PREVIOUS_HASH;

  for (let i = 0; i < events.length; i++) {
    const event = events[i];

    // Check sequence number
    if (Number(event.sequence_number) !== i + 1) {
      return {
        valid: false,
        message: "Invalid event sequence",
        failed_sequence: event.sequence_number,
      };
    }

    // Check previous hash
    if (event.previous_hash.trim() !== expectedPreviousHash) {
      return {
        valid: false,
        message: "Previous hash mismatch",
        failed_sequence: event.sequence_number,
      };
    }

    // Recreate event hash
    const hashInput = {
      batch_id: event.batch_id,
      sequence_number: Number(event.sequence_number),
      event_type: event.event_type,
      actor_id: event.actor_id,
      previous_custodian_id: event.previous_custodian_id,
      new_custodian_id: event.new_custodian_id,
      transfer_id: event.transfer_id,
      event_data: event.event_data,
      event_timestamp: new Date(event.event_timestamp).toISOString(),
      previous_hash: event.previous_hash.trim(),
    };

    const calculatedHash = createEventHash(hashInput);

    // Compare calculated and stored hash
    if (calculatedHash !== event.current_hash.trim()) {
      return {
        valid: false,
        message: "Event hash mismatch. Possible data tampering detected",
        failed_sequence: event.sequence_number,
      };
    }

    expectedPreviousHash = event.current_hash.trim();
  }

  // Verify final batch reference
  if (
    expectedPreviousHash !== batch.latest_event_hash.trim() ||
    events.length !== Number(batch.event_count)
  ) {
    return {
      valid: false,
      message: "Batch verification reference mismatch",
    };
  }

  return {
    valid: true,
    message: "Batch integrity verified successfully",
    verified_events: events.length,
  };
};

module.exports = { verifyBatchIntegrity };
