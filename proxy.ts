import { NextRequest, NextResponse } from "next/server";

export default function proxy(request: NextRequest) {
  // Example: A/B testing simulation
  const abTestCookie = request.cookies.get("ab-test")?.value;

  if (!abTestCookie) {
    // Set A/B test cookie if not present
    const response = NextResponse.next();
    response.cookies.set(
      "ab-test",
      Math.random() > 0.5 ? "variant-a" : "variant-b",
      {
        maxAge: 60 * 60 * 24 * 7, // 7 days
      },
    );
    return response;
  }

  // Example: Redirect based on user agent or other headers
  const userAgent = request.headers.get("user-agent") || "";

  if (userAgent.includes("bot")) {
    // Could redirect bots to a different page or add headers
    return NextResponse.next();
  }

  // Example: Add custom headers
  const response = NextResponse.next();
  response.headers.set("X-Custom-Header", "proxy-example");

  return response;
}
