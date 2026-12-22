/** Drop-in server routes for the Devvit React template.
 *
 *  How to use:
 *  1. Create the app from the React template (developers.reddit.com/new
 *     -> Web tab -> React), name it e.g. "pow-fruit".
 *  2. Copy this file's routes into the template's src/server/index.ts
 *     (or import registerPowFruitRoutes(app) from there).
 *  3. In devvit.json add:  "permissions": { "redis": true }
 *  4. Replace the template's game entrypoint with this game:
 *     point game.html at the built game (npm run build:reddit) or copy
 *     src/ of the game project into the template's src/client/.
 *  5. Keep the template's splash entrypoint as the feed preview; its
 *     Play button calls requestExpandedMode to open the game. */
import type { Hono } from "hono";
import { context, redis } from "@devvit/web/server";

const BOARD_KEY = "leaderboard:pow-fruit";

export function registerPowFruitRoutes(app: Hono) {
  app.get("/api/init", async (c) => {
    // No userId (logged-out viewer): no shared "anonymous" save.
    if (!context.userId) return c.json({ save: null });
    const save = await redis.get(`save:${context.userId}`);
    return c.json({ save: save ?? null });
  });

  app.post("/api/save", async (c) => {
    if (!context.userId) return c.json({ ok: true });
    const body = await c.req.json<{ data?: unknown }>().catch(() => null);
    const data = body?.data;
    if (typeof data === "string" && data.length < 20_000) {
      try {
        const parsed = JSON.parse(data);
        if (parsed && typeof parsed === "object") {
          await redis.set(`save:${context.userId}`, data);
        }
      } catch { /* ignore malformed save */ }
    }
    return c.json({ ok: true });
  });

  app.post("/api/score", async (c) => {
    if (!context.userId) return c.json({ ok: true });
    const body = await c.req.json<{ score?: unknown }>().catch(() => null);
    const score = body?.score;
    // Sanity cap: a perfect level/endless peak stays well under this.
    if (typeof score === "number" && Number.isFinite(score) && score > 0 && score <= 200_000) {
      const prev = await redis.zScore(BOARD_KEY, context.userId);
      if (prev === undefined || score > prev) {
        await redis.zAdd(BOARD_KEY, { member: context.userId, score: Math.floor(score) });
      }
    }
    return c.json({ ok: true });
  });

  app.post("/api/event", async (c) => {
    const body = await c.req.json<{ name?: unknown }>().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.slice(0, 64) : "unknown";
    console.log("[pow-fruit event]", name);
    return c.json({ ok: true });
  });
}
