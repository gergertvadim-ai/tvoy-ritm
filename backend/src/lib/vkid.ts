import { env } from '../config/env.js';

export interface VkIdUser {
  providerUserId: string;
  firstName: string | null;
  email: string | null;
  gender: 'male' | 'female' | null;
}

interface VkTokenResponse {
  access_token?: string;
  user_id?: number | string;
  email?: string;
  error?: string;
  error_description?: string;
}

interface VkUserInfoResponse {
  user?: {
    user_id?: string | number;
    first_name?: string;
    last_name?: string;
    email?: string;
    sex?: number; // 1 = female, 2 = male
  };
  error?: string;
}

/**
 * Обмен authorization code на токены через официальный VK ID OAuth 2.1 + PKCE (id.vk.ru).
 */
export async function exchangeVkIdCode(params: {
  code: string;
  codeVerifier: string;
  deviceId: string;
  redirectUri: string;
}): Promise<VkIdUser> {
  if (!env.vkClientId) {
    throw new Error('VK_CLIENT_ID не настроен на сервере');
  }
  if (
    env.vkAllowedRedirectUris.length > 0 &&
    !env.vkAllowedRedirectUris.includes(params.redirectUri)
  ) {
    throw new Error('Неразрешённый redirectUri для VK ID');
  }

  const form = new URLSearchParams({
    grant_type: 'authorization_code',
    client_id: env.vkClientId,
    code: params.code,
    code_verifier: params.codeVerifier,
    device_id: params.deviceId,
    redirect_uri: params.redirectUri
  });
  if (env.vkClientSecret) {
    form.set('client_secret', env.vkClientSecret);
  }

  const tokenRes = await fetch('https://id.vk.ru/oauth2/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString()
  });
  const tokenJson = (await tokenRes.json()) as VkTokenResponse;
  if (!tokenRes.ok || !tokenJson.access_token || !tokenJson.user_id) {
    throw new Error(tokenJson.error_description || tokenJson.error || 'Ошибка обмена кода VK ID');
  }

  const infoForm = new URLSearchParams({
    client_id: env.vkClientId,
    access_token: tokenJson.access_token
  });
  const infoRes = await fetch('https://id.vk.ru/oauth2/user_info', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: infoForm.toString()
  });
  const infoJson = (await infoRes.json()) as VkUserInfoResponse;
  const u = infoJson.user || {};

  const gender: 'male' | 'female' | null =
    u.sex === 1 ? 'female' : u.sex === 2 ? 'male' : null;

  return {
    providerUserId: String(u.user_id || tokenJson.user_id),
    firstName: u.first_name ? String(u.first_name).trim().slice(0, 60) : null,
    email: u.email || tokenJson.email || null,
    gender
  };
}
