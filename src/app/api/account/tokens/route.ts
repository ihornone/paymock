import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { guardAdminMutation, guardAdminRead } from '@/server/auth/admin-guard';
import { recordAudit } from '@/server/db/audit.repository';
import {
  createPersonalAccessToken,
  listPersonalAccessTokens,
  revokePersonalAccessTokens,
} from '@/server/auth/personal-access-token';
import { logger } from '@/shared/logger';

const NO_STORE = { 'Cache-Control': 'private, no-store' } as const;

export async function GET(req: NextRequest) {
  const guard = await guardAdminRead(req, 'account.tokens.list');
  if (!guard.ok) return guard.error;

  const { actor } = guard.context;
  const tokens = await listPersonalAccessTokens(actor.userId);

  return NextResponse.json({ tokens }, { headers: NO_STORE });
}

export async function POST(req: NextRequest) {
  const guard = await guardAdminMutation(req, {
    action: 'account.token.issue',
    targetType: 'personal_access_token',
    rateLimitBucket: 'account.token.issue',
    limit: 10,
  });
  if (!guard.ok) return guard.error;

  const { actor, ip, userAgent } = guard.context;

  const tokenBodySchema = z.object({
    name: z.string().trim().min(1).max(64).optional().default('default'),
  });

  const rawBody = await req.json().catch(() => ({}));
  const parsed = tokenBodySchema.safeParse(rawBody && typeof rawBody === 'object' ? rawBody : {});
  const name = parsed.success ? parsed.data.name : 'default';

  const created = await createPersonalAccessToken(actor.userId, name);

  await recordAudit({
    actorUserId: actor.userId,
    actorKind: actor.kind,
    action: 'account.token.issue',
    targetType: 'personal_access_token',
    targetId: created.id,
    ip,
    userAgent,
    result: 'success',
    detail: name,
  });

  logger.info({ event: 'personal_access_token_issued', userId: actor.userId, tokenName: name });

  return NextResponse.json(
    {
      token: created.token,
      id: created.id,
      name,
      createdAt: created.createdAt,
    },
    { status: 201, headers: NO_STORE }
  );
}

export async function DELETE(req: NextRequest) {
  const guard = await guardAdminMutation(req, {
    action: 'account.token.revoke',
    targetType: 'personal_access_token',
    rateLimitBucket: 'account.token.revoke',
    limit: 30,
  });
  if (!guard.ok) return guard.error;

  const { actor, ip, userAgent } = guard.context;

  const name = req.nextUrl.searchParams.get('name') || undefined;
  const revoked = await revokePersonalAccessTokens(actor.userId, name);

  await recordAudit({
    actorUserId: actor.userId,
    actorKind: actor.kind,
    action: 'account.token.revoke',
    targetType: 'personal_access_token',
    ip,
    userAgent,
    result: 'success',
    detail: name ?? 'all',
  });

  return NextResponse.json({ success: true, revoked }, { headers: NO_STORE });
}
