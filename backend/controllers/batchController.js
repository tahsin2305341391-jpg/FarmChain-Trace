


const pool = require("../config/db");
const crypto = require("crypto");

const {
  GENESIS_PREVIOUS_HASH,
  createEventHash,
} = require("../services/hashService");

// =====================================
// 1. CREATE BATCH
// =====================================

const createBatch = async (req, res) => {
  const client = await pool.connect();
  let transactionStarted = false;

  try {
    const { product_name, quantity, unit, harvest_date, origin } = req.body;

    if (
      !product_name ||
      quantity === undefined ||
      !unit ||
      !harvest_date ||
      !origin
    ) {
      return res.status(400).json({
        success: false,
        message: "All batch fields are required",
      });
    }

    if (
      typeof product_name !== "string" ||
      typeof unit !== "string" ||
      typeof origin !== "string" ||
      typeof harvest_date !== "string" ||
      !Number.isFinite(Number(quantity)) ||
      Number(quantity) <= 0 ||
      Number(quantity) > 999999999.999 ||
      !/^\d+(\.\d{1,3})?$/.test(String(quantity)) ||
      product_name.trim().length > 150 ||
      unit.trim().length > 30 ||
      origin.trim().length > 255 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(harvest_date) ||
      !Number.isFinite(Date.parse(harvest_date + "T00:00:00Z")) ||
      new Date(harvest_date + "T00:00:00Z")
        .toISOString().slice(0, 10) !== harvest_date
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid batch information",
      });
    }

    if (!req.user || !req.user.user_id || req.user.role !== "Farmer") {
      return res.status(403).json({
        success: false,
        message: "Farmer access required",
      });
    }

    await client.query("BEGIN");
    transactionStarted = true;

    const farmerResult = await client.query(
      `SELECT user_id
       FROM users
       WHERE user_id = $1
       AND role = 'Farmer'
       AND is_active = TRUE`,
      [req.user.user_id]
    );

    if (farmerResult.rows.length === 0) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(403).json({
        success: false,
        message: "Active farmer account not found",
      });
    }

    const batchId = crypto.randomUUID();
    const farmerId = req.user.user_id;
    const eventTimestamp = new Date();

    const eventData = {
      product_name: product_name.trim(),
      quantity: Number(quantity),
      unit: unit.trim(),
      harvest_date,
      origin: origin.trim(),
    };

    const event = {
      batch_id: batchId,
      sequence_number: 1,
      event_type: "BATCH_CREATED",
      actor_id: farmerId,
      previous_custodian_id: null,
      new_custodian_id: farmerId,
      transfer_id: null,
      event_data: eventData,
      event_timestamp: eventTimestamp.toISOString(),
      previous_hash: GENESIS_PREVIOUS_HASH,
    };

    const currentHash = createEventHash(event);

    const batchResult = await client.query(
      `INSERT INTO batches (
        batch_id,
        product_name,
        quantity,
        unit,
        harvest_date,
        origin,
        farmer_id,
        current_custodian_id,
        latest_event_hash,
        event_count
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 1)
      RETURNING *`,
      [
        batchId,
        eventData.product_name,
        eventData.quantity,
        eventData.unit,
        harvest_date,
        eventData.origin,
        farmerId,
        farmerId,
        currentHash,
      ]
    );

    await client.query(
      `INSERT INTO custody_logs (
        batch_id,
        sequence_number,
        event_type,
        actor_id,
        previous_custodian_id,
        new_custodian_id,
        event_data,
        event_timestamp,
        previous_hash,
        current_hash
      )
      VALUES ($1, 1, 'BATCH_CREATED', $2, NULL, $2, $3, $4, $5, $6)`,
      [
        batchId,
        farmerId,
        JSON.stringify(eventData),
        eventTimestamp,
        GENESIS_PREVIOUS_HASH,
        currentHash,
      ]
    );

    await client.query(
      `INSERT INTO audit_logs (
        actor_id,
        action,
        resource_type,
        resource_id,
        outcome,
        details
      )
      VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        farmerId,
        "BATCH_CREATED",
        "BATCH",
        batchId,
        "SUCCESS",
        JSON.stringify({ product_name: eventData.product_name }),
      ]
    );

    await client.query("COMMIT");
    transactionStarted = false;

    return res.status(201).json({
      success: true,
      message: "Agricultural batch created successfully",
      batch: batchResult.rows[0],
    });

  } catch (error) {
    if (transactionStarted) {
      await client.query("ROLLBACK");
    }

    console.error("Batch Creation Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create batch",
    });

  } finally {
    client.release();
  }
};

// =====================================
// 2. PUBLIC BATCH TRACKING
// =====================================

const trackBatch = async (req, res) => {
  try {
    const { publicId } = req.params;

    const batchResult = await pool.query(
      `SELECT
        public_id,
        product_name,
        quantity,
        unit,
        harvest_date,
        origin,
        availability_status,
        event_count,
        created_at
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

    const logsResult = await pool.query(
      `SELECT
        sequence_number,
        event_type,
        event_data,
        event_timestamp,
        previous_hash,
        current_hash
       FROM custody_logs
       WHERE batch_id = (
         SELECT batch_id FROM batches WHERE public_id = $1
       )
       ORDER BY sequence_number ASC`,
      [publicId]
    );

    return res.status(200).json({
      success: true,
      message: "Batch tracking information retrieved successfully",
      batch,
      history: logsResult.rows,
    });

  } catch (error) {
    console.error("Batch Tracking Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve batch tracking information",
    });
  }
};

module.exports = {
  createBatch,
  trackBatch,
};
