const pool = require("../config/db");
const { createEventHash } = require("../services/hashService");

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const NEXT_ROLE = {
  Farmer: "Distributor",
  Distributor: "Retailer",
};

// =====================================
// 1. CREATE TRANSFER REQUEST
// =====================================

const createTransfer = async (req, res) => {
  const { batch_id, recipient_id } = req.body;

  if (
    !UUID_REGEX.test(batch_id || "") ||
    !UUID_REGEX.test(recipient_id || "")
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid batch_id and recipient_id are required",
    });
  }

  if (!NEXT_ROLE[req.user.role]) {
    return res.status(403).json({
      success: false,
      message: "Your role cannot initiate a transfer",
    });
  }

  let client;
  let transactionStarted = false;

  try {
    client = await pool.connect();

    await client.query("BEGIN");
    transactionStarted = true;

    // Lock batch to prevent simultaneous transfers
    const batchResult = await client.query(
      `SELECT batch_id, current_custodian_id, product_name
       FROM batches
       WHERE batch_id = $1
       FOR UPDATE`,
      [batch_id]
    );

    if (batchResult.rows.length === 0) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(404).json({
        success: false,
        message: "Batch not found",
      });
    }

    const batch = batchResult.rows[0];

    if (batch.current_custodian_id !== req.user.user_id) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(403).json({
        success: false,
        message: "Only the current custodian can transfer this batch",
      });
    }

    // Verify sender account
    const senderResult = await client.query(
      `SELECT role, is_active
       FROM users
       WHERE user_id = $1`,
      [req.user.user_id]
    );

    if (
      senderResult.rows.length === 0 ||
      !senderResult.rows[0].is_active ||
      senderResult.rows[0].role !== req.user.role
    ) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(403).json({
        success: false,
        message: "Active sender account required",
      });
    }

    // Verify recipient and required role
    const recipientResult = await client.query(
      `SELECT user_id, full_name, role, is_active
       FROM users
       WHERE user_id = $1`,
      [recipient_id]
    );

    if (recipientResult.rows.length === 0) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(404).json({
        success: false,
        message: "Recipient not found",
      });
    }

    const recipient = recipientResult.rows[0];

    if (!recipient.is_active) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(403).json({
        success: false,
        message: "Recipient account is inactive",
      });
    }

    if (
      recipient.user_id === req.user.user_id ||
      recipient.role !== NEXT_ROLE[req.user.role]
    ) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(400).json({
        success: false,
        message: `Recipient must have role ${NEXT_ROLE[req.user.role]}`,
      });
    }

    // Create pending transfer
    const transferResult = await client.query(
      `INSERT INTO custody_transfers (
        batch_id,
        sender_id,
        recipient_id
      )
      VALUES ($1, $2, $3)
      RETURNING *`,
      [batch_id, req.user.user_id, recipient_id]
    );

    const transfer = transferResult.rows[0];

    // Record audit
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
        req.user.user_id,
        "TRANSFER_REQUESTED",
        "TRANSFER",
        transfer.transfer_id,
        "SUCCESS",
        JSON.stringify({
          batch_id,
          recipient_id,
        }),
      ]
    );

    await client.query("COMMIT");
    transactionStarted = false;

    return res.status(201).json({
      success: true,
      message: "Transfer request created successfully",
      transfer,
    });

  } catch (error) {
    if (client && transactionStarted) {
      await client.query("ROLLBACK");
    }

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "A pending transfer already exists for this batch",
      });
    }

    console.error("Create Transfer Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create transfer request",
    });

  } finally {
    if (client) client.release();
  }
};

// =====================================
// 2. GET PENDING TRANSFERS
// =====================================

const getPendingTransfers = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
        t.transfer_id,
        t.batch_id,
        t.sender_id,
        t.recipient_id,
        t.status,
        t.requested_at,
        b.product_name,
        b.quantity,
        b.unit,
        s.full_name AS sender_name,
        s.role AS sender_role
       FROM custody_transfers t
       JOIN batches b ON b.batch_id = t.batch_id
       JOIN users s ON s.user_id = t.sender_id
       WHERE t.recipient_id = $1
       AND t.status = 'Pending'
       ORDER BY t.requested_at ASC
       LIMIT 100`,
      [req.user.user_id]
    );

    return res.status(200).json({
      success: true,
      count: result.rows.length,
      transfers: result.rows,
    });

  } catch (error) {
    console.error("Pending Transfer Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve pending transfers",
    });
  }
};

// =====================================
// 3. ACCEPT TRANSFER
// =====================================

const acceptTransfer = async (req, res) => {
  const { transferId } = req.params;

  if (!UUID_REGEX.test(transferId || "")) {
    return res.status(400).json({
      success: false,
      message: "Invalid transfer ID",
    });
  }

  let client;
  let transactionStarted = false;

  try {
    client = await pool.connect();

    await client.query("BEGIN");
    transactionStarted = true;

    // Lock transfer
    const transferResult = await client.query(
      `SELECT *
       FROM custody_transfers
       WHERE transfer_id = $1
       FOR UPDATE`,
      [transferId]
    );

    if (transferResult.rows.length === 0) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(404).json({
        success: false,
        message: "Transfer not found",
      });
    }

    const transfer = transferResult.rows[0];

    if (transfer.recipient_id !== req.user.user_id) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(403).json({
        success: false,
        message: "Only the intended recipient can accept this transfer",
      });
    }

    if (transfer.status !== "Pending") {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(409).json({
        success: false,
        message: "Transfer is no longer pending",
      });
    }

    // Lock batch
    const batchResult = await client.query(
      `SELECT *
       FROM batches
       WHERE batch_id = $1
       FOR UPDATE`,
      [transfer.batch_id]
    );

    const batch = batchResult.rows[0];

    if (!batch) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(404).json({
        success: false,
        message: "Batch not found",
      });
    }

    if (batch.current_custodian_id !== transfer.sender_id) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(409).json({
        success: false,
        message: "Batch custodian has changed",
      });
    }

    // Verify both accounts and role transition
    const accountsResult = await client.query(
      `SELECT user_id, role, is_active
       FROM users
       WHERE user_id IN ($1, $2)`,
      [transfer.sender_id, transfer.recipient_id]
    );

    const sender = accountsResult.rows.find(
      u => u.user_id === transfer.sender_id
    );

    const recipient = accountsResult.rows.find(
      u => u.user_id === transfer.recipient_id
    );

    if (
      !sender ||
      !recipient ||
      !sender.is_active ||
      !recipient.is_active ||
      recipient.role !== req.user.role ||
      NEXT_ROLE[sender.role] !== recipient.role
    ) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(403).json({
        success: false,
        message: "Transfer accounts or roles are no longer valid",
      });
    }

    const eventTimestamp = new Date();
    const previousHash = batch.latest_event_hash.trim();
    const sequenceNumber = Number(batch.event_count) + 1;

    const eventData = {
      transfer_id: transfer.transfer_id,
      product_name: batch.product_name,
      from_user_id: transfer.sender_id,
      to_user_id: transfer.recipient_id,
      from_role: sender.role,
      to_role: recipient.role,
    };

    // Generate next SHA-256 event hash
    const event = {
      batch_id: batch.batch_id,
      sequence_number: sequenceNumber,
      event_type: "TRANSFER_ACCEPTED",
      actor_id: req.user.user_id,
      previous_custodian_id: transfer.sender_id,
      new_custodian_id: transfer.recipient_id,
      transfer_id: transfer.transfer_id,
      event_data: eventData,
      event_timestamp: eventTimestamp.toISOString(),
      previous_hash: previousHash,
    };

    const currentHash = createEventHash(event);

    // Record custody event
    await client.query(
      `INSERT INTO custody_logs (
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
      )
      VALUES (
        $1, $2, 'TRANSFER_ACCEPTED',
        $3, $4, $5, $6, $7, $8, $9, $10
      )`,
      [
        batch.batch_id,
        sequenceNumber,
        req.user.user_id,
        transfer.sender_id,
        transfer.recipient_id,
        transfer.transfer_id,
        JSON.stringify(eventData),
        eventTimestamp,
        previousHash,
        currentHash,
      ]
    );

    // Update current custodian and hash reference
    await client.query(
      `UPDATE batches
       SET current_custodian_id = $1,
           latest_event_hash = $2,
           event_count = $3,
           updated_at = NOW()
       WHERE batch_id = $4`,
      [
        transfer.recipient_id,
        currentHash,
        sequenceNumber,
        batch.batch_id,
      ]
    );

    // Mark transfer accepted
    await client.query(
      `UPDATE custody_transfers
       SET status = 'Accepted',
           decided_at = NOW()
       WHERE transfer_id = $1`,
      [transfer.transfer_id]
    );

    // Record audit event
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
        req.user.user_id,
        "TRANSFER_ACCEPTED",
        "BATCH",
        batch.batch_id,
        "SUCCESS",
        JSON.stringify({
          transfer_id: transfer.transfer_id,
          sender_id: transfer.sender_id,
          recipient_id: transfer.recipient_id,
          sequence_number: sequenceNumber,
        }),
      ]
    );

    await client.query("COMMIT");
    transactionStarted = false;

    return res.status(200).json({
      success: true,
      message: "Transfer accepted successfully",
      transfer_id: transfer.transfer_id,
      batch_id: batch.batch_id,
      previous_custodian_id: transfer.sender_id,
      current_custodian_id: transfer.recipient_id,
      sequence_number: sequenceNumber,
      latest_event_hash: currentHash,
    });

  } catch (error) {
    if (client && transactionStarted) {
      await client.query("ROLLBACK");
    }

    console.error("Accept Transfer Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to accept transfer",
    });

  } finally {
    if (client) client.release();
  }
};

// =====================================
// 4. REJECT TRANSFER
// =====================================

const rejectTransfer = async (req, res) => {
  const { transferId } = req.params;

  if (!UUID_REGEX.test(transferId || "")) {
    return res.status(400).json({
      success: false,
      message: "Invalid transfer ID",
    });
  }

  let client;
  let transactionStarted = false;

  try {
    client = await pool.connect();

    await client.query("BEGIN");
    transactionStarted = true;

    const transferResult = await client.query(
      `SELECT *
       FROM custody_transfers
       WHERE transfer_id = $1
       FOR UPDATE`,
      [transferId]
    );

    if (transferResult.rows.length === 0) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(404).json({
        success: false,
        message: "Transfer not found",
      });
    }

    const transfer = transferResult.rows[0];

    if (transfer.recipient_id !== req.user.user_id) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(403).json({
        success: false,
        message: "Only the intended recipient can reject this transfer",
      });
    }

    if (transfer.status !== "Pending") {
      await client.query("ROLLBACK");
      transactionStarted = false;

      return res.status(409).json({
        success: false,
        message: "Transfer is no longer pending",
      });
    }

    await client.query(
      `UPDATE custody_transfers
       SET status = 'Rejected',
           decided_at = NOW()
       WHERE transfer_id = $1`,
      [transferId]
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
        req.user.user_id,
        "TRANSFER_REJECTED",
        "TRANSFER",
        transferId,
        "SUCCESS",
        JSON.stringify({
          batch_id: transfer.batch_id,
          sender_id: transfer.sender_id,
        }),
      ]
    );

    await client.query("COMMIT");
    transactionStarted = false;

    return res.status(200).json({
      success: true,
      message: "Transfer rejected successfully",
      transfer_id: transferId,
      status: "Rejected",
    });

  } catch (error) {
    if (client && transactionStarted) {
      await client.query("ROLLBACK");
    }

    console.error("Reject Transfer Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to reject transfer",
    });

  } finally {
    if (client) client.release();
  }
};

module.exports = {
  createTransfer,
  getPendingTransfers,
  acceptTransfer,
  rejectTransfer,
};
