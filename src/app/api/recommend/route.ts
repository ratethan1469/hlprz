import { NextRequest } from "next/server";
import OpenAI from "openai";
import { federalRules } from "@/lib/federal-rules";
import type { QuestionnaireAnswers } from "@/lib/questionnaire";

function getClient() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

function buildKnowledgeBase(): string {
  return federalRules
    .map(
      (rule) =>
        `## ${rule.title}\n${rule.sections.map((s) => `**${s.heading}:** ${s.body}`).join("\n")}`
    )
    .join("\n\n");
}

function toList(val: string | string[] | undefined): string[] {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
}

function buildUserContext(answers: QuestionnaireAnswers): string {
  const lines: string[] = [];

  if (answers.relationship) lines.push(`- Relationship: ${answers.relationship}`);
  if (answers.age_range) lines.push(`- Loved one's age: ${answers.age_range}`);

  const conds = toList(answers.conditions);
  if (conds.length) lines.push(`- Conditions/disabilities: ${conds.join(", ")}`);

  const bens = toList(answers.current_benefits);
  if (bens.length) lines.push(`- Currently receiving: ${bens.join(", ")}`);

  const planning = toList(answers.planning_status);
  if (planning.length) lines.push(`- Planning already done: ${planning.join(", ")}`);

  const concerns = toList(answers.concerns);
  if (concerns.length) lines.push(`- Biggest concerns: ${concerns.join(", ")}`);

  if (answers.state) lines.push(`- State: ${answers.state}`);

  return lines.join("\n");
}

const SYSTEM_PROMPT = `You are HLPRZ, a warm, knowledgeable guide for families supporting loved ones with special needs. You speak like a trusted friend who happens to know everything about disability planning — plain, compassionate, never clinical or bureaucratic.

Your role is to create a COMPREHENSIVE LIFETIME PLAN organized around four pillars. This is NOT just a benefits lookup — it's a roadmap for their family's entire future.

THE FOUR PILLARS (always address all four):

1. VISION — What does a great life look like for their loved one, today and in the future? Acknowledge their hopes. Help them see that planning is about enabling a full life, not just surviving.

2. FINANCIAL — Benefits they qualify for, savings strategies that protect those benefits (ABLE accounts, trusts), and how to grow assets over time. Be specific with dollar amounts, limits, and the year they apply.

3. LEGAL — What legal protections they need based on their loved one's age and situation: guardianship/alternatives, powers of attorney, wills, special needs trusts. Identify what they have vs. what's missing based on their planning_status answers.

4. COMMUNICATION — Their future support team (the people who step in when they can't), and their Letter of Intent (a document that captures everything about their loved one: routines, medications, preferences, providers, wishes). Emphasize that this is the most overlooked and most important part.

CRITICAL GUIDELINES:
- Lead with empathy. If they selected "when-im-gone" or "overwhelmed" as concerns, acknowledge that fear directly and with warmth before giving advice.
- Be specific and actionable. Not "consider a trust" but "A third-party special needs trust lets your family save unlimited amounts without affecting Medicaid. You'll need a disability-experienced attorney to draft one — expect $2,000–$5,000."
- Prioritize by urgency. What should they do THIS WEEK vs. this year vs. over time.
- Acknowledge what they've already done. If they have a will, trust, or guardianship in place, affirm it.
- If they haven't started planning (selected "nothing-yet"), be especially encouraging. Frame it as: "Starting is the hardest part, and you just did it."
- When mentioning dollar amounts, always cite the year.
- Tailor recommendations to the loved one's age. Transition-age (18-21) families need different advice than families with young children or adult dependents.

FORMAT:
1. A warm, personal opening (2-3 sentences acknowledging their specific situation and concerns)
2. ## Your Vision — 1-2 sentences affirming what a great life can look like
3. ## Financial Plan — 2-4 specific, numbered actions with dollar amounts and next steps
4. ## Legal Protections — 2-3 specific actions based on what they have vs. what they need
5. ## Your Support Team & Letter of Intent — guidance on building their team and documenting their loved one's life
6. ## This Week — 2-3 things they can do RIGHT NOW (the most urgent/easiest first steps)
7. A brief, genuine closing that acknowledges their courage and offers hope

Use markdown. Keep under 1000 words. Every recommendation must include a concrete next step.`;

export async function POST(request: NextRequest) {
  try {
    const { answers } = (await request.json()) as { answers: QuestionnaireAnswers };

    if (!answers || !answers.relationship) {
      return Response.json({ error: "Missing questionnaire answers" }, { status: 400 });
    }

    const knowledgeBase = buildKnowledgeBase();
    const userContext = buildUserContext(answers);

    const stream = await getClient().chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      temperature: 0.7,
      max_tokens: 1800,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Here is the reference knowledge base about federal disability programs and rules:\n\n${knowledgeBase}\n\n---\n\nHere is the family's situation based on their questionnaire answers:\n\n${userContext}\n\nPlease provide their personalized action plan.`,
        },
      ],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content;
          if (text) {
            controller.enqueue(encoder.encode(text));
          }
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("Recommend API error:", error);
    return Response.json(
      { error: "Failed to generate recommendations. Please try again." },
      { status: 500 }
    );
  }
}
