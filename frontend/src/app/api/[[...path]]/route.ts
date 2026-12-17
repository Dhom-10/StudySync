// Public demo only: the backend runs inside this route with sample data in memory (see backend/src/demo-env.ts).
// Locally this route isn't used; the frontend calls the backend on port 4000.
import "./demo-flag";
import "../../../../../backend/src/demo-env";
import app from "../../../../../backend/src/app";
import { backfillCards } from "../../../../../backend/src/services/review";

let ready: Promise<void> | null = null;
const setup = () =>
  (ready ??= import("../../../../../backend/src/seed").then(() => {
    backfillCards();
  }));

async function handler(req: Request) {
  if (process.env.NEXT_PUBLIC_DEMO !== "1") return new Response("Not found", { status: 404 });
  await setup();
  return app.fetch(req);
}

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export { handler as GET, handler as POST, handler as PUT, handler as PATCH, handler as DELETE, handler as OPTIONS };
