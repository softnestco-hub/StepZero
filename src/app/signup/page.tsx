"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { signup } from "@/app/actions/auth";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const pendingPlanStr = localStorage.getItem("pendingPlan");
      const pendingPlan = pendingPlanStr ? JSON.parse(pendingPlanStr) : null;

      const result = await signup({
        email,
        password,
        pendingPlan,
      });

      if (result.success) {
        router.push("/success");
      } else {
        setError(result.error || "Signup failed");
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4">
      <Card className="w-full max-w-md rounded-[2.5rem] border-primary/5 shadow-xl">
        <CardHeader className="space-y-4 text-center pt-10">
          <div className="mx-auto w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl">
            0
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-bold">Create account</CardTitle>
            <CardDescription className="text-base text-balance">
              Save your plan and start your 7-day journey today.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pb-12 px-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground px-1">Email</label>
                <Input name="email" type="email" placeholder="you@example.com" required className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground px-1">Password</label>
                <Input name="password" type="password" placeholder="••••••••" required className="rounded-xl h-12" />
              </div>
            </div>
            {error && <p className="text-sm text-destructive px-1">{error}</p>}
            <Button disabled={loading} className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/10">
              {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : "Create Account"}
            </Button>
          </form>
          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-bold hover:underline">
              Log in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
