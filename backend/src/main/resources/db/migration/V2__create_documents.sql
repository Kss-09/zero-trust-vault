CREATE TABLE documents
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    file_name VARCHAR(500) NOT NULL,

    s3_key VARCHAR(1000) UNIQUE NOT NULL,

    encrypted_aes_key TEXT NOT NULL,

    iv VARCHAR(255) NOT NULL,

    checksum VARCHAR(255) NOT NULL,

    file_size_bytes BIGINT,

    mime_type VARCHAR(255),

    is_deleted BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMPTZ DEFAULT now(),

    updated_at TIMESTAMPTZ DEFAULT now()
);