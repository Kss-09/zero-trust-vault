ALTER TABLE users
    ADD COLUMN if not exists mfa_enabled BOOLEAN DEFAULT FALSE;

ALTER TABLE users
    ADD COLUMN if not exists totp_secret VARCHAR(255);