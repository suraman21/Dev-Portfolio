/**
 * Regenerates php-backend/database/seed.sql from the current default CMS content
 * so the optional cPanel/PHP path stays consistent with the shipped real projects.
 * Run: npx tsx scripts/regen-seed.mts
 */
import fs from "node:fs";
import path from "node:path";
import { defaultCmsData, defaultContactMessages } from "../src/data/cms-defaults";
import { generateMysqlExport } from "../src/lib/sql-export";

const adminBlock = `-- ============================================================================
-- Dev-Portfolio CMS — Seed Data (cPanel phpMyAdmin Safe)
-- Regenerated from src/data defaults (real client projects).
-- Default Admin Login: admin@sura.dev / admin1234
-- IMPORTANT: Change the admin password immediately after deploy!
-- ============================================================================

SET NAMES utf8mb4;

-- Bcrypt hash for "admin1234"
INSERT INTO \`admin_users\` (\`email\`, \`name\`, \`password_hash\`, \`role\`, \`is_active\`)
VALUES (
  'admin@sura.dev',
  'Sura Aman',
  '$2y$10$wH8Z4.E9jR9k1F1x0S2Z6eP8P2kH8s3b3y3cV1Y8vM9Z6uV1d4b9S',
  'owner',
  1
)
ON DUPLICATE KEY UPDATE \`name\` = VALUES(\`name\`);

`;

const out = adminBlock + generateMysqlExport(defaultCmsData, defaultContactMessages);
const target = path.join(process.cwd(), "php-backend", "database", "seed.sql");
fs.writeFileSync(target, out, "utf8");
console.log("Wrote", target, `(${out.length} chars, ${defaultCmsData.projects.length} projects)`);
