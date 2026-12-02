import type { NextRequest } from 'next/server';
import { getPlatform } from '@/lib/server/platform';
import { getRequestContext } from '@/lib/server/request-context';
import { apiError, apiSuccess } from '@/lib/server/http';

export async function GET(request: NextRequest) {
  try {
    const context = await getRequestContext(request);
    const platform = getPlatform();
    const url = new URL(request.url);
    const status = url.searchParams.get('status') ?? 'REQUESTED';
    const approvals = await platform.ports.approvals.listForTenant(context.tenantId, status);
    return apiSuccess({ approvals, persistence: platform.persistence });
  } catch (error) {
    return apiError(error);
  }
}
