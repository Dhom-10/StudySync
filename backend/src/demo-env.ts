// Settings for the public demo on Vercel (DEMO=1). Imported before the database so it opens in memory:
// every cold start begins from the sample data, and nothing a visitor does is kept.
if (process.env.DEMO === "1") {
  process.env.DB_PATH ??= ":memory:";
  process.env.UPLOADS_DIR ??= "/tmp/studysync-uploads";
}
export {};
