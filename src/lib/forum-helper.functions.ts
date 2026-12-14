import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { generateResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { FORUM_FACTS } from "./forum-facts";

const askSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(2000) }))
    .min(1)
    .max(30),
});

const INSTRUCTIONS = `You are the friendly helper for the Africa AI Safety Forum website. Answer prospective attendees using ONLY these facts:
${FORUM_FACTS}
Rules: be warm and concise (2-4 short sentences, markdown allowed). Never invent dates, venues, prices, speakers or policies. If the facts don't cover the question, or the person wants to speak to the organisers, register interest, partner, sponsor or get a personal answer, say so honestly and end your reply with the exact token [ENQUIRY] so the site can offer a form to pass their question to the organising team.`;

export const askForumHelper = createServerFn({ method: "POST" })
  .inputValidator((d) => askSchema.parse(d))
  .handler(async ({ data }) => {
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions: INSTRUCTIONS,
        input: data.messages.map((m) => ({ role: m.role, content: m.content })),
      });
      let text = "";
      for (const item of res.output) {
        if (item.type === "message") {
          for (const c of item.content) if (c.type === "output_text") text += c.text;
        }
      }
      const offerEnquiry = text.includes("[ENQUIRY]");
      return { reply: text.replace("[ENQUIRY]", "").trim() || "Sorry, I couldn't answer that.", offerEnquiry, error: null };
    } catch (error) {
      console.error(error instanceof GatewayError ? error.code : error);
      return { reply: "", offerEnquiry: true, error: "The helper is unavailable right now. You can still send your question to the team." };
    }
  });

const enquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  question: z.string().trim().min(1).max(2000),
  conversation: z.string().max(20000).optional(),
});

export const submitForumEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("forum_enquiries").insert({
      name: data.name,
      email: data.email,
      question: data.question,
      conversation: data.conversation ?? null,
    });
    if (error) {
      console.error(error);
      return { ok: false };
    }
    return { ok: true };
  });
