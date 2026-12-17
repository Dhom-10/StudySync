import { Hono } from "hono";
import { cors } from "hono/cors";
import assistant from "./routes/assistant.js";
import calendar from "./routes/calendar.js";
import documents from "./routes/documents.js";
import review from "./routes/review.js";
import lessons from "./routes/lessons.js";
import subjects from "./routes/subjects.js";

const app = new Hono();

app.use(
  "*",
  cors({ origin: process.env.FRONTEND_URL ?? "http://localhost:3000", credentials: true })
);

// Public demo: browsing, reviewing flashcards and editing notes work; recording, uploads, AI and deleting don't,
// since there is no Whisper or Ollama on the server and visitors share the same sample data.
if (process.env.DEMO === "1") {
  const allowed = [/^\/api\/review\/\d+$/, /^\/api\/lessons\/\d+\/notes$/];
  app.use("*", async (c, next) => {
    if (c.req.method === "GET" || c.req.method === "OPTIONS" || allowed.some((r) => r.test(c.req.path))) return next();
    return c.json({ error: "This is a demo with sample data. Recording, uploads and AI run on your own computer in the full app." }, 403);
  });
}

app.get("/health", (c) => c.json({ status: "ok" }));

app.route("/api/lessons", lessons);
app.route("/api/subjects", subjects);
app.route("/api/documents", documents);
app.route("/api/review", review);
app.route("/api", calendar);
app.route("/api", assistant);

export default app; 
