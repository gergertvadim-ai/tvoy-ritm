-- «ТВОЙ РИТМ» — Начальная схема PostgreSQL (РФ, 152-ФЗ, RuStore)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Пользователи и внешние российские провайдеры входа (VK ID / Яндекс ID)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE,
  password_hash TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'moderator', 'admin')),
  privacy_accepted_at TIMESTAMPTZ NOT NULL,
  terms_accepted_at TIMESTAMPTZ NOT NULL,
  medical_disclaimer_accepted_at TIMESTAMPTZ NOT NULL,
  legal_doc_version TEXT NOT NULL DEFAULT '2026-12',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_login_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS user_identities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL CHECK (provider IN ('vkid', 'yandex')),
  provider_user_id TEXT NOT NULL,
  email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (provider, provider_user_id)
);

CREATE TABLE IF NOT EXISTS auth_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  refresh_token_hash TEXT NOT NULL UNIQUE,
  device_info TEXT,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_auth_sessions_user ON auth_sessions(user_id);

-- 2. Персональный профиль (замена клиентских profiles/*.js)
CREATE TABLE IF NOT EXISTS user_profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT 'Атлет',
  gender TEXT NOT NULL DEFAULT 'male' CHECK (gender IN ('male', 'female')),
  inventory JSONB NOT NULL DEFAULT '["bodyweight"]'::jsonb,
  goal TEXT NOT NULL DEFAULT 'toning' CHECK (goal IN ('comeback', 'weight_loss', 'toning', 'strength')),
  level TEXT NOT NULL DEFAULT 'experienced' CHECK (level IN ('beginner', 'experienced', 'expert')),
  stage SMALLINT NOT NULL DEFAULT 1 CHECK (stage BETWEEN 1 AND 3),
  stage_workouts SMALLINT NOT NULL DEFAULT 0 CHECK (stage_workouts >= 0),
  day_index SMALLINT NOT NULL DEFAULT 0 CHECK (day_index BETWEEN 0 AND 2),
  guilty_pleasure JSONB NOT NULL DEFAULT '{"name":"Кусок торта","emoji":"🍰","kcalPerUnit":400,"unitGenitive":"порции"}'::jsonb,
  settings JSONB NOT NULL DEFAULT '{"restSec":60,"wakeLock":true,"soundEnabled":true,"soundTheme":"kinetic_chord"}'::jsonb,
  onboarding_done BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Версионный контент на сервере
CREATE TABLE IF NOT EXISTS content_versions (
  version INT PRIMARY KEY,
  checksum TEXT NOT NULL,
  notes TEXT,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS exercises (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  gear JSONB NOT NULL DEFAULT '["bodyweight"]'::jsonb,
  fallback_id TEXT,
  gender_focus TEXT NOT NULL DEFAULT 'all',
  muscles JSONB NOT NULL DEFAULT '[]'::jsonb,
  youtube_search_url TEXT,
  tips TEXT,
  is_timed BOOLEAN NOT NULL DEFAULT FALSE,
  work_sec_by_level JSONB,
  kcal_per_set NUMERIC(6,2),
  kcal_per_min NUMERIC(6,2),
  alternatives JSONB NOT NULL DEFAULT '[]'::jsonb,
  phases_svg JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS warmup_steps (
  id TEXT PRIMARY KEY,
  sort_order SMALLINT NOT NULL,
  name TEXT NOT NULL,
  duration_sec SMALLINT NOT NULL,
  muscles JSONB NOT NULL DEFAULT '[]'::jsonb,
  tips TEXT,
  youtube_search_url TEXT,
  phases_svg JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS programs (
  id SERIAL PRIMARY KEY,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  goal TEXT NOT NULL CHECK (goal IN ('comeback', 'weight_loss', 'toning', 'strength')),
  stage SMALLINT NOT NULL CHECK (stage BETWEEN 1 AND 3),
  day_index SMALLINT NOT NULL CHECK (day_index BETWEEN 0 AND 2),
  focus TEXT NOT NULL,
  exercise_ids JSONB NOT NULL,
  fallback_pool JSONB NOT NULL DEFAULT '[]'::jsonb,
  UNIQUE (gender, goal, stage, day_index)
);

CREATE TABLE IF NOT EXISTS phrases (
  id SERIAL PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('start', 'before_first', 'between_sets', 'before_next', 'finish')),
  gender TEXT NOT NULL CHECK (gender IN ('all', 'male', 'female')),
  body TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (kind, gender, body)
);

CREATE TABLE IF NOT EXISTS achievement_defs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  metric_key TEXT NOT NULL,
  thresholds JSONB NOT NULL,
  unit TEXT NOT NULL,
  icon_key TEXT NOT NULL,
  sort_order SMALLINT NOT NULL
);

-- 4. Тренировки, замеры, достижения и история фраз
CREATE TABLE IF NOT EXISTS workouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  client_uuid UUID NOT NULL,
  performed_date DATE NOT NULL,
  performed_hour SMALLINT NOT NULL CHECK (performed_hour BETWEEN 0 AND 23),
  title TEXT NOT NULL,
  goal TEXT NOT NULL,
  stage SMALLINT NOT NULL,
  level TEXT NOT NULL,
  duration_min SMALLINT NOT NULL DEFAULT 0,
  planned_kcal INT NOT NULL DEFAULT 0,
  burned_kcal INT NOT NULL DEFAULT 0,
  completed_count SMALLINT NOT NULL DEFAULT 0,
  total_count SMALLINT NOT NULL DEFAULT 0,
  skipped_count SMALLINT NOT NULL DEFAULT 0,
  swapped_count SMALLINT NOT NULL DEFAULT 0,
  skipped_names JSONB NOT NULL DEFAULT '[]'::jsonb,
  finish_phrase TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, client_uuid)
);

CREATE INDEX IF NOT EXISTS idx_workouts_user_date ON workouts(user_id, performed_date DESC);

CREATE TABLE IF NOT EXISTS workout_exercises (
  id BIGSERIAL PRIMARY KEY,
  workout_id UUID NOT NULL REFERENCES workouts(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  exercise_name TEXT NOT NULL,
  replaced_from TEXT,
  planned_sets SMALLINT NOT NULL DEFAULT 0,
  completed_sets SMALLINT NOT NULL DEFAULT 0,
  completed_sec INT NOT NULL DEFAULT 0,
  skipped BOOLEAN NOT NULL DEFAULT FALSE,
  kcal_planned NUMERIC(6,2) NOT NULL DEFAULT 0,
  kcal_earned NUMERIC(6,2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS measurements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  measured_date DATE NOT NULL,
  weight_kg NUMERIC(5,2),
  waist_cm NUMERIC(5,1),
  chest_cm NUMERIC(5,1),
  hips_cm NUMERIC(5,1),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_measurements_user_date ON measurements(user_id, measured_date DESC);

CREATE TABLE IF NOT EXISTS user_achievements (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL REFERENCES achievement_defs(id) ON DELETE CASCADE,
  current_tier SMALLINT NOT NULL DEFAULT 0,
  progress_value NUMERIC NOT NULL DEFAULT 0,
  unlocked_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, achievement_id)
);

CREATE TABLE IF NOT EXISTS recent_phrases (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  phrase_id INT NOT NULL REFERENCES phrases(id) ON DELETE CASCADE,
  shown_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_recent_phrases_user ON recent_phrases(user_id, shown_at DESC);

-- 5. Подписки и идемпотентные платежи (RuStore Pay)
CREATE TABLE IF NOT EXISTS subscriptions (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  plan_id TEXT NOT NULL DEFAULT 'trial' CHECK (plan_id IN ('trial', 'monthly_299', 'yearly_1490', 'lifetime')),
  status TEXT NOT NULL DEFAULT 'trial' CHECK (status IN ('trial', 'active', 'expired', 'cancelled')),
  provider TEXT NOT NULL DEFAULT 'system' CHECK (provider IN ('system', 'rustore', 'yookassa')),
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payment_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider TEXT NOT NULL,
  external_payment_id TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  plan_id TEXT,
  payload_json JSONB NOT NULL,
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
