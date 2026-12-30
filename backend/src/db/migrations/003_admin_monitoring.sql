-- Мониторинг доступности (графики в мини-админке) и журнал действий администратора
CREATE TABLE IF NOT EXISTS health_samples (
  id BIGSERIAL PRIMARY KEY,
  checked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  db_ok BOOLEAN NOT NULL,
  db_latency_ms INT NOT NULL DEFAULT 0,
  avg_api_latency_ms INT NOT NULL DEFAULT 0,
  requests_count INT NOT NULL DEFAULT 0,
  errors_5xx INT NOT NULL DEFAULT 0,
  rss_mb INT NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_health_samples_checked_at ON health_samples(checked_at DESC);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id BIGSERIAL PRIMARY KEY,
  admin_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  details_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_created_at ON admin_audit_logs(created_at DESC);
