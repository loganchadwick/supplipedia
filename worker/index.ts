import { handleEvent } from "./event.ts";
import { logPageHit, safeLog } from "./log.ts";
import { isApiEventPath, shouldLogPageHit } from "./paths.ts";

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);

    if (isApiEventPath(url.pathname)) {
      return handleEvent(request, env, ctx);
    }

    const response = await env.ASSETS.fetch(request);

    if (shouldLogPageHit(request, response)) {
      ctx.waitUntil(
        safeLog("page_hit_log_failed", () => logPageHit(env, request, response)),
      );
    }

    return response;
  },
} satisfies ExportedHandler<Env>;
