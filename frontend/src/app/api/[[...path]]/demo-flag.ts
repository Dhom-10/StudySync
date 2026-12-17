// Turns on the backend's demo mode before its database module loads.
if (process.env.NEXT_PUBLIC_DEMO === "1") process.env.DEMO = "1";
export {};
