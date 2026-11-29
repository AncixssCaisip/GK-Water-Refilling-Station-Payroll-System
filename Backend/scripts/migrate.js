import db from '../db.js'

await db.query('ALTER TABLE customers ADD COLUMN IF NOT EXISTS email VARCHAR(100) DEFAULT NULL')
await db.query('ALTER TABLE customers ADD COLUMN IF NOT EXISTS email_verified TINYINT(1) NOT NULL DEFAULT 0')
await db.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS email VARCHAR(100) DEFAULT NULL')
await db.query(`
  CREATE TABLE IF NOT EXISTS verification_tokens (
    id         INT          AUTO_INCREMENT PRIMARY KEY,
    email      VARCHAR(100) NOT NULL,
    token      VARCHAR(64)  NOT NULL UNIQUE,
    type       VARCHAR(20)  NOT NULL DEFAULT 'register',
    expires_at DATETIME     NOT NULL,
    INDEX (token),
    INDEX (email)
  )
`)

console.log('All DB changes applied successfully.')
process.exit(0)
