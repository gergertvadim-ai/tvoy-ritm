-- Противопоказания / ограничения пользователя и теги ограничений на упражнениях
ALTER TABLE user_profiles
  ADD COLUMN IF NOT EXISTS contraindications JSONB NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE exercises
  ADD COLUMN IF NOT EXISTS contra_tags JSONB NOT NULL DEFAULT '[]'::jsonb;
