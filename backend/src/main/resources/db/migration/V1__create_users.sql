CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    email VARCHAR(255) UNIQUE NOT NULL,

    password_hash VARCHAR(255) NOT NULL,

    mfa_secret VARCHAR(255),

    mfa_enabled BOOLEAN DEFAULT FALSE,

    salt VARCHAR(255) NOT NULL,

    storage_used_bytes BIGINT DEFAULT 0,

    created_at TIMESTAMPTZ DEFAULT now(),

    updated_at TIMESTAMPTZ DEFAULT now()
);