"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { login } from "@/app/actions/auth";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4">
      <Card className="w-full max-w-md rounded-[2.5rem] border-primary/5 shadow-xl">
        <CardHeader className="space-y-4 text-center pt-10">
          <div className="mx-auto w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl">
            0
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-bold">Welcome back</CardTitle>
            <CardDescription className="text-base text-balance">
              Continue your journey of turning ideas into action.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pb-12 px-10">
          <form action={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground px-1">Email</label>
                <Input name="email" type="email" placeholder="you@example.com" required className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground px-1 flex justify-between">
                  Password
                  <Link href="#" className="text-xs text-primary font-medium hover:underline">Forgot?</Link>
                </label>
                <Input name="password" type="password" placeholder="••••••••" required className="rounded-xl h-12" />
              </div>
            </div>
            {error && <p className="text-sm text-red-500 px-1">{error}</p>}
            <Button disabled={loading} type="submit" className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/10">
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          <div className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-primary font-bold hover:underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
