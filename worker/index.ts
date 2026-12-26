import { handleAdmin, isAdminPath } from "./admin.ts";
import { classifyTraffic } from "./classify.ts";
import { handleEvent } from "./event.ts";
import { logPageHit, safeLog, type AnalyticsEnv } from "./log.ts";
import {
  CHECKER_PATH,
  isApiEventPath,
  isEmbedPath,
  isOldCheckerPath,
  shouldLogPageHit,
} from "./paths.ts";
import {
  fillRecallsPage,
  handleRecallsApi,
  isRecallsPage,
  RECALLS_API_PATH,
  withoutCacheChecks,
} from "./recalls-page.ts";
import { syncRecalls } from "./recalls.ts";
import { SEARCH_CONSOLE_CRON, syncSearchConsole } from "./search-console.ts";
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

    if (url.pathname === RECALLS_API_PATH) {
      return handleRecallsApi(request, env);
    }

    if (isAdminPath(url.pathname)) {
      return handleAdmin(request, env);
    }

    if (isOldCheckerPath(url.pathname)) {
      const target = new URL(CHECKER_PATH, url);
      // Old links listed supplements in `s` and medications in `m`.
      const stack = url.searchParams.get("s");
      if (stack) target.searchParams.set("s", stack);
      return Response.redirect(target.toString(), 301);
    }

    const response = isRecallsPage(url.pathname)
      ? await fillRecallsPage(await env.ASSETS.fetch(withoutCacheChecks(request)), env)
      : await env.ASSETS.fetch(request);
    const evidence = classifyTraffic(request);
    // Readers of other sites get no cookie and are not matched to visits here.
    const visitor = isEmbedPath(url.pathname)
      ? { id: null, isNew: false }
      : assignVisitorId(request, {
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

  async scheduled(controller: ScheduledController, env: AnalyticsEnv): Promise<void> {
    const now = new Date(controller.scheduledTime);
    // Each update has its own run, so that neither can stop the other.
    if (controller.cron === SEARCH_CONSOLE_CRON) await syncSearchConsole(env, now);
    else await syncRecalls(env, now);
  },
} satisfies ExportedHandler<AnalyticsEnv>;
