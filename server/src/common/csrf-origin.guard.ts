import {
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import type { Request } from 'express';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

const normalise = (origin: string) => origin.trim().replace(/\/$/, '');

/** Origins allowed to make credentialed, state-changing calls: the web app(s) in CLIENT_URL. */
const allowedOrigins = () =>
  (process.env.CLIENT_URL ?? 'http://localhost:5173')
    .split(',')
    .map(normalise)
    .filter(Boolean);

/**
 * Cross-site request forgery defence for cookie authentication.
 *
 * In production the auth cookie is `SameSite=None` (web app and API live on
 * different sites), so a browser attaches it to a request made by *any* page.
 * CORS does not help: a plain HTML form POST is a "simple request" that is sent
 * without a preflight, and the server would act on it. Browsers always send an
 * `Origin` header on cross-site POSTs, so any state-changing request that names
 * an origin other than the web app (or the API itself, e.g. Swagger UI) is
 * refused. Requests without an `Origin` (API clients, curl, server-to-server)
 * are not browser cross-site requests and are unaffected.
 */
@Injectable()
export class CsrfOriginGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    if (context.getType() !== 'http') return true;
    const request = context.switchToHttp().getRequest<Request>();
    if (SAFE_METHODS.has(request.method.toUpperCase())) return true;

    const origin = request.headers.origin;
    if (!origin) return true;
    if (allowedOrigins().includes(normalise(origin))) return true;
    try {
      // Same origin as the API itself (e.g. the Swagger UI in development).
      if (new URL(origin).host === request.headers.host) return true;
    } catch {
      // "null" and other unparseable origins fall through and are refused.
    }
    throw new ForbiddenException('Cross-site request refused');
  }
}
