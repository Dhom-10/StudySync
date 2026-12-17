// Vercel entry for the public demo. Locally the app runs through src/index.ts instead.
import "../src/demo-env.js";
import { handle } from "hono/vercel";
import app from "../src/app.js";
import { backfillCards } from "../src/services/review.js";

await import("../src/seed.js");
backfillCards();

const handler = handle(app);
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;
