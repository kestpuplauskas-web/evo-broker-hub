import { afterEach, describe, expect, it, vi } from "vitest";
import { deliverQuote } from "../evo/quote-email.server";

const input = {
  name: "Testas Testaitis", phone: "+37069249602", email: "test@example.com",
  type: "KASKO draudimas", note: "Testas", consent: true,
  requestId: "e43739f4-92fa-4b12-80ee-b3e7a504be43",
};

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("Draudimo užklausos", () => {
  it("delivers only to info@evobroker.lt even if input specifies another recipient", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-only");
    const fetchMock = vi.fn().mockResolvedValue(Response.json({ id: "email-id" }));
    vi.stubGlobal("fetch", fetchMock);
    await deliverQuote({ ...input, to: "other@example.com" });
    const call = fetchMock.mock.calls[0];
    if (!call) throw new Error("Expected an email request");
    const body = JSON.parse(call[1].body);
    expect(body.to).toEqual(["info@evobroker.lt"]);
    expect(body.from).toBe("EVO broker <info@evobroker.lt>");
  });
  it("does not send without consent", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(deliverQuote({ ...input, consent: false })).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("does not claim success when Resend rejects the send", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-only");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Send rejected", { status: 403 })));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(deliverQuote(input)).rejects.toThrow("403");
    log.mockRestore();
  });
});