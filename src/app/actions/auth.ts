"use server";

import { db } from "@/db";
import { users, ideas } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { login as setAuthCookie, logout as removeAuthCookie } from "@/lib/auth";
import { redirect } from "next/navigation";
import { z } from "zod";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function signup(data: {
  email: string;
  password: string;
  pendingPlan?: any;
}) {
  const { email, password, pendingPlan } = data;

  const validatedFields = authSchema.safeParse({ email, password });

  if (!validatedFields.success) {
    return { success: false, error: "Invalid email or password (min 6 characters)." };
  }

  try {
    const existingUser = await db.select().from(users).where(eq(users.email, email)).get();

    if (existingUser) {
      return { success: false, error: "User already exists." };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [newUser] = await db.insert(users).values({
      email,
      password: hashedPassword,
    }).returning();

    // Save pending plan if exists
    if (pendingPlan && newUser) {
      await db.insert(ideas).values({
        userId: newUser.id,
        title: pendingPlan.title,
        description: pendingPlan.description,
        niche: pendingPlan.niche,
        timeAvailable: pendingPlan.timeAvailable,
        simplifiedIdea: pendingPlan.simplifiedIdea,
        firstAction: pendingPlan.firstAction,
        sevenDayPlan: pendingPlan.sevenDayPlan,
        successMetric: pendingPlan.successMetric,
        notNowList: pendingPlan.notNowList,
        status: "not_started",
      });
    }

    await setAuthCookie({ id: newUser.id, email: newUser.email });
    return { success: true };
  } catch (error) {
    console.error("Signup error:", error);
    return { success: false, error: "Failed to create account." };
  }
}

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const validatedFields = authSchema.safeParse({ email, password });

  if (!validatedFields.success) {
    return { error: "Invalid email or password." };
  }

  const user = await db.select().from(users).where(eq(users.email, email)).get();

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return { error: "Invalid email or password." };
  }

  await setAuthCookie({ id: user.id, email: user.email });
  redirect("/dashboard");
}

export async function logout() {
  await removeAuthCookie();
  redirect("/");
}
