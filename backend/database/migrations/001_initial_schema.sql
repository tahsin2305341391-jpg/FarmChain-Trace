
-- FarmChain Trace
-- Initial PostgreSQL Database Schema
-- Based on SRS Section 6

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- =====================================
-- 1. USERS
-- =====================================

CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(254) NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL
        CHECK (role IN (
            'Farmer',
            'Distributor',
            'Retailer',
            'Administrator'
        )),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX users_email_unique
ON users (LOWER(email));

-- =====================================
-- 2. BATCHES
-- =====================================

CREATE TABLE batches (
    batch_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    public_id UUID NOT NULL UNIQUE DEFAULT gen_random_uuid(),
    product_name VARCHAR(150) NOT NULL,
    quantity NUMERIC(12,3) NOT NULL CHECK (quantity > 0),
    unit VARCHAR(30) NOT NULL,
    harvest_date DATE NOT NULL,
    origin VARCHAR(255) NOT NULL,

    farmer_id UUID NOT NULL REFERENCES users(user_id)
        ON DELETE RESTRICT,

    current_custodian_id UUID NOT NULL REFERENCES users(user_id)
        ON DELETE RESTRICT,

    availability_status VARCHAR(20) NOT NULL DEFAULT 'Unavailable'
        CHECK (availability_status IN ('Available', 'Unavailable')),

    latest_event_hash CHAR(64) NOT NULL
        CHECK (latest_event_hash ~ '^[0-9a-f]{64}$'),

    event_count INTEGER NOT NULL DEFAULT 1
        CHECK (event_count > 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (harvest_date <= CURRENT_DATE)
);

CREATE INDEX batches_farmer_idx ON batches(farmer_id);
CREATE INDEX batches_custodian_idx ON batches(current_custodian_id);
CREATE INDEX batches_availability_idx ON batches(availability_status);

-- =====================================
-- 3. CUSTODY TRANSFERS
-- =====================================

CREATE TABLE custody_transfers (
    transfer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    batch_id UUID NOT NULL REFERENCES batches(batch_id)
        ON DELETE RESTRICT,

    sender_id UUID NOT NULL REFERENCES users(user_id)
        ON DELETE RESTRICT,

    recipient_id UUID NOT NULL REFERENCES users(user_id)
        ON DELETE RESTRICT,

    status VARCHAR(20) NOT NULL DEFAULT 'Pending'
        CHECK (status IN ('Pending', 'Accepted', 'Rejected')),

    requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    decided_at TIMESTAMPTZ,

    CHECK (sender_id <> recipient_id),

    CHECK (
        (status = 'Pending' AND decided_at IS NULL)
        OR
        (status IN ('Accepted', 'Rejected') AND decided_at IS NOT NULL)
    )
);

CREATE UNIQUE INDEX one_pending_transfer_per_batch
ON custody_transfers(batch_id)
WHERE status = 'Pending';

CREATE INDEX transfers_sender_idx ON custody_transfers(sender_id);
CREATE INDEX transfers_recipient_idx ON custody_transfers(recipient_id);

-- =====================================
-- 4. CUSTODY LOGS
-- =====================================

CREATE TABLE custody_logs (
    log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    batch_id UUID NOT NULL REFERENCES batches(batch_id)
        ON DELETE RESTRICT,

    sequence_number INTEGER NOT NULL CHECK (sequence_number > 0),

    event_type VARCHAR(30) NOT NULL
        CHECK (event_type IN (
            'BATCH_CREATED',
            'TRANSFER_ACCEPTED',
            'MOVEMENT_RECORDED'
        )),

    actor_id UUID NOT NULL REFERENCES users(user_id)
        ON DELETE RESTRICT,

    previous_custodian_id UUID REFERENCES users(user_id)
        ON DELETE RESTRICT,

    new_custodian_id UUID REFERENCES users(user_id)
        ON DELETE RESTRICT,

    transfer_id UUID REFERENCES custody_transfers(transfer_id)
        ON DELETE RESTRICT,

    event_data JSONB NOT NULL DEFAULT '{}'::JSONB,

    event_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    previous_hash CHAR(64) NOT NULL
        CHECK (previous_hash ~ '^[0-9a-f]{64}$'),

    current_hash CHAR(64) NOT NULL
        CHECK (current_hash ~ '^[0-9a-f]{64}$'),

    UNIQUE(batch_id, sequence_number),

    CHECK (
        (event_type = 'TRANSFER_ACCEPTED' AND transfer_id IS NOT NULL)
        OR
        (event_type <> 'TRANSFER_ACCEPTED' AND transfer_id IS NULL)
    )
);

CREATE UNIQUE INDEX accepted_transfer_event_unique
ON custody_logs(transfer_id)
WHERE event_type = 'TRANSFER_ACCEPTED';

CREATE INDEX custody_logs_batch_idx
ON custody_logs(batch_id, sequence_number);

CREATE INDEX custody_logs_actor_idx
ON custody_logs(actor_id);

-- =====================================
-- 5. AUDIT LOGS
-- =====================================

CREATE TABLE audit_logs (
    audit_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    actor_id UUID REFERENCES users(user_id)
        ON DELETE SET NULL,

    action VARCHAR(100) NOT NULL,

    resource_type VARCHAR(50),

    resource_id UUID,

    outcome VARCHAR(30) NOT NULL,

    details JSONB NOT NULL DEFAULT '{}'::JSONB,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX audit_logs_actor_idx ON audit_logs(actor_id);
CREATE INDEX audit_logs_created_idx ON audit_logs(created_at);
CREATE INDEX audit_logs_resource_idx
ON audit_logs(resource_type, resource_id);

-- =====================================
-- END OF INITIAL SCHEMA
-- =====================================
