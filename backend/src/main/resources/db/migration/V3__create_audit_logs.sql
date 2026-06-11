CREATE TABLE audit_logs
(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID REFERENCES users(id),

    doc_id UUID REFERENCES documents(id),

    action VARCHAR(50) NOT NULL,

    ip_address VARCHAR(45),

    user_agent TEXT,

    metadata JSONB,

    created_at TIMESTAMPTZ DEFAULT now()
);