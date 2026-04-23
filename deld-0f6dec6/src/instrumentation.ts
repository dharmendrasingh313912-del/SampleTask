export async function register() {
  if (process.env["NEXT_RUNTIME"] === "nodejs") {
    try {
      const packageJson = await import("package.json") as Record<string, unknown>;

      const logData: Record<string, string> = {
        version: (packageJson["version"] as string) || "unknown",
        currentTime: new Date().toISOString()
      };

      if ("archiveTimestamp" in packageJson && typeof packageJson["archiveTimestamp"] === "string") {
        logData["bundledAt"] = packageJson["archiveTimestamp"] as string;
      }

      console.log(`Application is starting | ${JSON.stringify(logData)}`);
    } catch (error) {
      console.log(`Application is starting | ${JSON.stringify({ currentTime: new Date().toISOString() })}`);
      console.error("[instrumentation] Failed to read package.json:", error);
    }
  }
}
