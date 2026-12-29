import test from 'node:test';
import assert from 'node:assert/strict';
import { hashPassword, sha256, signJwt, verifyJwt, verifyPassword } from '../lib/crypto.js';
import { calcSetsPerExercise, estimateExerciseKcal } from '../lib/kcal.js';
import { computeAchievements } from '../lib/ach.js';
import { extractCatalogFromWww } from '../scripts/extract-catalog.js';
import { buildApp } from '../app.js';

test('scrypt password hash & verify', () => {
  const hash = hashPassword('StrongPass123!');
  assert.ok(hash.startsWith('scrypt$'));
  assert.equal(verifyPassword('StrongPass123!', hash), true);
  assert.equal(verifyPassword('WrongPass', hash), false);
});

test('JWT sign & verify rejects wrong secret and keeps claims', () => {
  const secret = 'test-secret-with-at-least-32-characters-long';
  const token = signJwt({ sub: 'user-123', role: 'user', typ: 'access' }, secret, 60);
  const ok = verifyJwt(token, secret);
  assert.ok(ok);
  assert.equal(ok.sub, 'user-123');
  assert.equal(ok.typ, 'access');
  assert.equal(verifyJwt(token, 'another-secret-with-at-least-32-chars'), null);
  assert.notEqual(sha256('token-a'), sha256('token-b'));
});

test('calorie engine accounts for gender, cardio vs isolation, and skips', () => {
  const jumpRope = {
    is_timed: true,
    work_sec_by_level: { beginner: 45, experienced: 60, expert: 80 },
    kcal_per_min: 13.5
  };
  const bicepCurl = { is_timed: false, kcal_per_set: 6.2 };

  const sets = calcSetsPerExercise('experienced', 'weight_loss', 1);
  assert.equal(sets, 4);

  const ropeMale = estimateExerciseKcal(jumpRope, {
    level: 'experienced',
    sets,
    gender: 'male',
    goalId: 'weight_loss',
    stage: 1
  });
  const ropeFemale = estimateExerciseKcal(jumpRope, {
    level: 'experienced',
    sets,
    gender: 'female',
    goalId: 'weight_loss',
    stage: 1
  });
  const curlMale = estimateExerciseKcal(bicepCurl, {
    level: 'experienced',
    sets,
    gender: 'male',
    goalId: 'weight_loss',
    stage: 1
  });
  const skippedRope = estimateExerciseKcal(jumpRope, {
    level: 'experienced',
    sets: 0,
    completedSec: 0,
    gender: 'male',
    goalId: 'weight_loss',
    stage: 1
  });

  assert.ok(ropeMale > curlMale, 'Скакалка должна сжигать больше подъёма на бицепс');
  assert.ok(Math.abs(ropeFemale / ropeMale - 0.72) < 0.01, 'Для женщин коэффициент 0.72');
  assert.equal(skippedRope, 0, 'Пропущенное упражнение даёт 0 ккал');
});

test('achievements compute early_bird hour and streaks correctly', () => {
  const achs = computeAchievements([
    { performed_date: '2026-12-01', performed_hour: 8, burned_kcal: 220, stage: 1 },
    { performed_date: '2026-12-02', performed_hour: 20, burned_kcal: 310, stage: 1 }
  ]);
  const firstStep = achs.find((a) => a.id === 'first_step')!;
  const earlyBird = achs.find((a) => a.id === 'early_bird')!;
  const fireKcal = achs.find((a) => a.id === 'fire_kcal')!;
  const streak = achs.find((a) => a.id === 'streak_days')!;

  assert.equal(firstStep.unlocked, true);
  assert.equal(earlyBird.value, 1);
  assert.equal(fireKcal.value, 530);
  assert.equal(fireKcal.unlocked, true);
  assert.equal(streak.value, 2);
});

test('catalog extractor loads all 117 exercises, 72 programs, and 200 finish phrases', () => {
  const cat = extractCatalogFromWww();
  assert.equal(cat.exercises.length, 117);
  assert.equal(cat.exercises.filter((e) => e.id.startsWith('alt_')).length, 66);
  assert.equal(cat.programs.length, 72);
  assert.equal(cat.phrases.finishMale.length, 100);
  assert.equal(cat.phrases.finishFemale.length, 100);
  const rope = cat.exercises.find((e) => e.id === 'jump_rope_intervals')!;
  assert.deepEqual(rope.work_sec_by_level, { beginner: 45, experienced: 60, expert: 80 });
  const pullup = cat.exercises.find((e) => e.id === 'pullups_standard')!;
  assert.ok(pullup && pullup.contra_tags.includes('no_shoulders'));
});

test('protected endpoints reject unauthenticated requests with 401', async () => {
  const app = await buildApp();
  const resHealth = await app.inject({ method: 'GET', url: '/health' });
  assert.equal(resHealth.statusCode, 200);

  const resLegal = await app.inject({ method: 'GET', url: '/api/v1/legal/docs' });
  assert.equal(resLegal.statusCode, 200);

  for (const [method, url] of [
    ['GET', '/api/v1/bootstrap'],
    ['POST', '/api/v1/workouts/complete'],
    ['GET', '/api/v1/analytics'],
    ['GET', '/api/v1/account/export'],
    ['DELETE', '/api/v1/account'],
    ['GET', '/api/v1/billing/status']
  ] as const) {
    const res = await app.inject({ method, url });
    assert.equal(res.statusCode, 401, `${method} ${url} должен возвращать 401 без токена`);
  }

  await app.close();
});
