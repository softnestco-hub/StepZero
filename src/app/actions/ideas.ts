"use server";

import { db } from "@/db";
import { ideas } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { generateIdeaPlan } from "@/lib/ai/engine";
import { GeneratedPlan } from "@/types/plan";

export async function generatePlanAction(data: {
  title: string;
  description: string;
  niche?: string;
  timeAvailable: string;
}): Promise<GeneratedPlan> {
  try {
    const plan = await generateIdeaPlan(data);
    return plan;
  } catch (error) {
    console.error("Plan generation error:", error);
    throw new Error("Failed to generate plan");
  }
}

export async function savePlanAction(data: any) {
  const session = await getSession();
  if (!session) {
    return { success: false, error: "UNAUTHORIZED" };
  }

  try {
    const [newIdea] = await db.insert(ideas).values({
      userId: session.user.id,
      title: data.title,
      description: data.description,
      niche: data.niche,
      timeAvailable: data.timeAvailable,
      simplifiedIdea: data.simplifiedIdea,
      firstAction: data.firstAction,
      sevenDayPlan: data.sevenDayPlan,
      successMetric: data.successMetric,
      notNowList: data.notNowList,
      status: "not_started",
    }).returning();

    revalidatePath("/dashboard");
    return { success: true, redirectUrl: `/ideas/${newIdea.id}` };
  } catch (error) {
    console.error("Save plan error:", error);
    return { success: false, error: "Failed to save plan" };
  }
}

export async function createIdea(formData: FormData) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const niche = formData.get("niche") as string;
  const timeAvailable = formData.get("timeAvailable") as string;

  // Use the AI engine to generate the plan before saving
  const plan = await generateIdeaPlan({
    title,
    description,
    niche,
    timeAvailable,
  });

  const [newIdea] = await db.insert(ideas).values({
    userId: session.user.id,
    title,
    description,
    niche,
    timeAvailable,
    simplifiedIdea: plan.simplifiedIdea,
    firstAction: plan.firstAction,
    sevenDayPlan: plan.sevenDayPlan,
    successMetric: plan.successMetric,
    notNowList: plan.notNowList,
    status: "not_started",
  }).returning();

  revalidatePath("/dashboard");
  redirect(`/ideas/${newIdea.id}`);
}
