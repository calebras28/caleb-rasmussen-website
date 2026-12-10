import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock email delivery so the route can be tested without external services.
const sendMock = vi.fn().mockResolvedValue({ sent: true });
vi.mock("@/lib/email", () => ({
  sendContactNotification: (args: unknown) => sendMock(args),
}));

import { POST } from "@/app/api/contact/route";

function makeRequest(body: unknown, ip: string) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    sendMock.mockClear();
  });

  it("returns 400 for invalid input and does not touch the database", async () => {
    const res = await POST(
      makeRequest({ name: "", email: "bad", message: "x" }, "10.0.0.1"),
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.fieldErrors).toBeTruthy();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("emails a valid message and returns 201", async () => {
    const res = await POST(
      makeRequest(
        {
          name: "Jane Doe",
          email: "jane@example.com",
          subject: "Hi",
          message: "This is a legitimate message that is long enough.",
        },
        "10.0.0.2",
      ),
    );
    expect(res.status).toBe(201);
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it("rate limits repeated requests from the same IP", async () => {
    const ip = "10.0.0.3";
    const payload = {
      name: "Jane Doe",
      email: "jane@example.com",
      message: "This is a legitimate message that is long enough.",
    };
    // Limit is 5 per window.
    for (let i = 0; i < 5; i++) {
      const ok = await POST(makeRequest(payload, ip));
      expect(ok.status).toBe(201);
    }
    const blocked = await POST(makeRequest(payload, ip));
    expect(blocked.status).toBe(429);
  });
});
