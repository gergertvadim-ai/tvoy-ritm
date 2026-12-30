import 'dotenv/config';

function parseList(val: string | undefined): string[] {
  if (!val) return [];
  return val
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT || 3000),
  host: process.env.HOST || '0.0.0.0',
  allowedOrigins: Array.from(
    new Set([
      ...parseList(
        process.env.ALLOWED_ORIGINS ||
          'https://tvoy-ritm.netlify.app,https://gergertvadim-ai.github.io,capacitor://localhost,http://localhost'
      ),
      'https://gergertvadim-ai.github.io'
    ])
  ),
  databaseUrl:
    process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/tvoy_ritm',
  jwtAccessSecret:
    process.env.JWT_ACCESS_SECRET || 'dev-only-access-secret-change-in-production-32chars',
  jwtRefreshSecret:
    process.env.JWT_REFRESH_SECRET || 'dev-only-refresh-secret-change-in-production-32chars',
  jwtAccessTtlSec: Number(process.env.JWT_ACCESS_TTL_SEC || 900),
  jwtRefreshTtlDays: Number(process.env.JWT_REFRESH_TTL_DAYS || 30),
  vkClientId: process.env.VK_CLIENT_ID || '',
  vkClientSecret: process.env.VK_CLIENT_SECRET || '',
  vkAllowedRedirectUris: parseList(process.env.VK_ALLOWED_REDIRECT_URIS),
  trialDays: Number(process.env.TRIAL_DAYS || 7),
  rustorePayApiBase: (process.env.RUSTORE_PAY_API_BASE || 'https://public-api.rustore.ru').replace(
    /\/+$/,
    ''
  ),
  rustorePayKeyId: process.env.RUSTORE_PAY_KEY_ID || '',
  rustorePayPrivateKey: process.env.RUSTORE_PAY_PRIVATE_KEY || '',
  yookassaApiBase: (process.env.YOOKASSA_API_BASE || 'https://api.yookassa.ru/v3').replace(
    /\/+$/,
    ''
  ),
  yookassaShopId: process.env.YOOKASSA_SHOP_ID || '',
  yookassaSecretKey: process.env.YOOKASSA_SECRET_KEY || '',
  yookassaReturnUrl:
    process.env.YOOKASSA_RETURN_URL || 'https://gergertvadim-ai.github.io/tvoy-ritm/',
  adminEmails: parseList(process.env.ADMIN_EMAILS).map((e) => e.toLowerCase()),
  adminVkIds: parseList(process.env.ADMIN_VK_IDS),
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT || 465),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || ''
  },
  alertEmailTo: process.env.ALERT_EMAIL_TO || '',
  alertCooldownMin: Number(process.env.ALERT_COOLDOWN_MIN || 30),
  alertErrorThreshold5xx: Number(process.env.ALERT_ERROR_THRESHOLD_5XX || 5),
  legal: {
    privacyUrl:
      process.env.LEGAL_PRIVACY_URL ||
      'https://gergertvadim-ai.github.io/tvoy-ritm/legal/privacy.html',
    termsUrl:
      process.env.LEGAL_TERMS_URL ||
      'https://gergertvadim-ai.github.io/tvoy-ritm/legal/terms.html',
    medicalUrl:
      process.env.LEGAL_MEDICAL_URL ||
      'https://gergertvadim-ai.github.io/tvoy-ritm/legal/medical.html',
    version: process.env.LEGAL_DOC_VERSION || '2026-12'
  }
};

export function assertProdEnv(): void {
  if (!env.isProd) return;
  const problems: string[] = [];
  if (env.jwtAccessSecret.startsWith('dev-only') || env.jwtAccessSecret.length < 32) {
    problems.push('JWT_ACCESS_SECRET должен быть случайной строкой >= 32 символов');
  }
  if (env.jwtRefreshSecret.startsWith('dev-only') || env.jwtRefreshSecret.length < 32) {
    problems.push('JWT_REFRESH_SECRET должен быть случайной строкой >= 32 символов');
  }
  if (!process.env.DATABASE_URL) {
    problems.push('DATABASE_URL не задан');
  }
  if (problems.length > 0) {
    throw new Error(`Ошибка конфигурации production:\n- ${problems.join('\n- ')}`);
  }
}
