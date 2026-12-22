import { handleAdmin, isAdminPath } from "./admin.ts";
import { classifyTraffic } from "./classify.ts";
import { handleEvent } from "./event.ts";
import { logPageHit, safeLog, type AnalyticsEnv } from "./log.ts";
import { isApiEventPath, shouldLogPageHit } from "./paths.ts";
import {
  assignVisitorId,
  shouldAssignVisitor,
  withVisitorCookie,
} from "./visitor.ts";

export default {
  async fetch(
    request: Request,
    env: AnalyticsEnv,
    ctx: ExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);

    if (isApiEventPath(url.pathname)) {
      return handleEvent(request, env, ctx);
    }

    if (isAdminPath(url.pathname)) {
      return handleAdmin(request, env);
    }

    const response = await env.ASSETS.fetch(request);
    const evidence = classifyTraffic(request);
    const visitor = assignVisitorId(request, {
      eligible: shouldAssignVisitor(request, response, evidence.isBot),
    });

    if (shouldLogPageHit(request, response)) {
      ctx.waitUntil(
        safeLog("page_hit_log_failed", () =>
          logPageHit(env, request, response, visitor.id),
        ),
      );
    }

    if (visitor.isNew && visitor.id) {
      return withVisitorCookie(response, visitor.id, url);
    }

    return response;
  },
} satisfies ExportedHandler<AnalyticsEnv>;
