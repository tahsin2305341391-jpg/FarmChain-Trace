
const pool = require("../config/db");
const {
  verifyBatchIntegrity,
} = require("../services/verificationService");

const verifyBatch = async (req, res) => {
  try {
    const { publicId } = req.params;

    // Find batch
    const batchResult = await pool.query(
      `SELECT
        batch_id,
        public_id,
        latest_event_hash,
        event_count
       FROM batches
       WHERE public_id = $1`,
      [publicId]
    );

    if (batchResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Batch not found",
      });
    }

    const batch = batchResult.rows[0];

    // Retrieve complete custody history
    const eventsResult = await pool.query(
      `SELECT
        batch_id,
        sequence_number,
        event_type,
        actor_id,
        previous_custodian_id,
        new_custodian_id,
        transfer_id,
        event_data,
        event_timestamp,
        previous_hash,
        current_hash
       FROM custody_logs
       WHERE batch_id = $1
       ORDER BY sequence_number ASC`,
      [batch.batch_id]
    );

    // Verify hash chain
    const verification = verifyBatchIntegrity(
      eventsResult.rows,
      batch
    );

    return res.status(200).json({
      success: true,
      message: "Batch verification completed",
      public_id: batch.public_id,
      integrity_status: verification.valid
        ? "VALID"
        : "INVALID",
      verification,
    });

  } catch (error) {
    console.error("Batch Verification Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to verify batch integrity",
    });
  }
};

module.exports = { verifyBatch };
