import type { FastifyReply, FastifyRequest } from 'fastify';
import { env } from '../config/env.js';
import { verifyJwt } from './crypto.js';

export interface AuthUser {
  id: string;
  role: string;
}

declare module 'fastify' {
  interface FastifyRequest {
    authUser?: AuthUser;
  }
}

export async function requireAuth(req: FastifyRequest, reply: FastifyReply): Promise<void> {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    await reply.code(401).send({ error: 'unauthorized', message: 'Требуется авторизация' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const payload = verifyJwt(token, env.jwtAccessSecret);
  if (!payload || payload.typ !== 'access') {
    await reply.code(401).send({ error: 'invalid_token', message: 'Сессия истекла или недействительна' });
    return;
  }
  req.authUser = { id: payload.sub, role: payload.role };
}
