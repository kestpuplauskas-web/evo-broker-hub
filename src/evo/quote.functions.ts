import { createServerFn } from "@tanstack/react-start";
import { deliverQuote, quoteSchema } from "./quote-email.server";

export const sendQuote = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => quoteSchema.parse(input))
  .handler(async ({ data }) => deliverQuote(data));