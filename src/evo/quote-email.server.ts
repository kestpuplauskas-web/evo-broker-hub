import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(6).max(30).regex(/^[+\d\s()-]+$/),
  email: z.string().trim().email().max(254),
  type: z.string().trim().max(160),
  note: z.string().trim().max(3000),
  consent: z.literal(true),
  requestId: z.string().uuid(),
});

export async function deliverQuote(input: unknown) {
  const data = quoteSchema.parse(input);
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) throw new Error("Laiškų siuntimas nesukonfigūruotas. Skambinkite +370 692 49602.");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `evo-quote-${data.requestId}`,
    },
    body: JSON.stringify({
      from: "EVO broker <info@evobroker.lt>",
      to: ["info@evobroker.lt"],
      reply_to: data.email,
      subject: "Nauja draudimo užklausa iš EVO broker svetainės",
      text: [
        `Vardas ir pavardė: ${data.name}`,
        `Telefonas: ${data.phone}`,
        `El. paštas: ${data.email}`,
        `Draudimo rūšis: ${data.type || "Reikia konsultacijos"}`,
        `Poreikis: ${data.note || "Nenurodytas"}`,
        "Sutikimas tvarkyti duomenis atsakant į užklausą: taip",
      ].join("\n\n"),
    }),
  });
  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`Resend request failed [${response.status}]: ${errorBody}`);
    throw new Error(`Laiško išsiųsti nepavyko (${response.status}): ${errorBody}`);
  }
  const result: { id?: string } = await response.json();
  if (!result.id) throw new Error("Resend nepatvirtino siuntimo. Bandykite dar kartą.");
  return { sent: true, id: result.id };
}