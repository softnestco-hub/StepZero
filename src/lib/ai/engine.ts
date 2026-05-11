import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { z } from "zod";
import { SYSTEM_PROMPT } from "./prompts";
import { GeneratedPlan } from "@/types/plan";

const PlanSchema = z.object({
  simplifiedIdea: z.string(),
  firstAction: z.string(),
  sevenDayPlan: z.array(
    z.object({
      day: z.number(),
      task: z.string(),
    })
  ).length(7),
  successMetric: z.string(),
  notNowList: z.array(z.string()).min(3).max(5),
});

export async function generateIdeaPlan(data: {
  title: string;
  description: string;
  niche?: string;
  timeAvailable: string;
}): Promise<GeneratedPlan> {
  const { title, description, niche, timeAvailable } = data;

  if (!process.env.OPENAI_API_KEY) {
    console.warn("OPENAI_API_KEY not found. Using mock data.");
    return getMockPlan(title);
  }

  const prompt = SYSTEM_PROMPT
    .replace("{title}", title)
    .replace("{description}", description)
    .replace("{niche}", niche || "Not specified")
    .replace("{timeAvailable}", timeAvailable);

  try {
    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: PlanSchema,
      prompt: prompt,
    });

    return object;
  } catch (error) {
    console.error("Error generating idea plan:", error);
    throw new Error("Failed to generate action plan. Please try again later.");
  }
}

function getMockPlan(title: string): GeneratedPlan {
  return {
    simplifiedIdea: `A minimal version of ${title} focusing on core value.`,
    firstAction: "Spend 20 minutes sketching the basic concept on paper.",
    sevenDayPlan: [
      { day: 1, task: "Define the core problem you're solving." },
      { day: 2, task: "Identify your target audience." },
      { day: 3, task: "Research 3 similar existing solutions." },
      { day: 4, task: "Outline the simplest possible solution." },
      { day: 5, task: "Create a list of tools you'll need." },
      { day: 6, task: "Write a short pitch (2-3 sentences)." },
      { day: 7, task: "Share the pitch with one person for feedback." },
    ],
    successMetric: "One person expressed interest in the concept.",
    notNowList: [
      "Building a full website",
      "Setting up social media accounts",
      "Running paid ads",
      "Registering a business",
    ],
  };
}
